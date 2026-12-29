"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import type { ExpressionSpecification, Map as MlMap } from "maplibre-gl";
import OUTLINES_JSON from "@/content/orchard-outlines.json";
import { partsOf, type Overlay } from "@/content/overlays";
import COUNTS from "@/content/lots-counts.json";

/** Boundaries traced from an owners\u2019 map, by orchard name. */
const OUTLINES = OUTLINES_JSON as Record<string, { ring: number[][]; map: string; label: string }>;

/** First and last year an orchard is on record, read from its "years" text. */
function span(years: string | null | undefined): [number, number] {
  const t = years ?? "";
  if (/mid-20th/.test(t)) return [1940, 1960];
  const ys = [...t.matchAll(/(\d{4})(s?)/g)].map((m) => [Number(m[1]), m[2] === "s"] as const);
  if (ys.length === 0) return [0, 0];
  const first = ys[0][0];
  const last = ys[ys.length - 1];
  const end = /present/.test(t) ? 2100 : last[0] + (last[1] ? 9 : 0);
  return [first, Math.max(first, end)];
}

/** A ring of the given acreage around a point: a size, not a boundary. */
function ring(lon: number, lat: number, acres: number): GeoJSON.Feature {
  const r = Math.sqrt((acres * 4046.86) / Math.PI);
  const pts = Array.from({ length: 49 }, (_, i) => {
    const a = (i / 48) * 2 * Math.PI;
    return [lon + (r * Math.cos(a)) / (111320 * Math.cos((lat * Math.PI) / 180)), lat + (r * Math.sin(a)) / 110950];
  });
  return { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [pts] } };
}
const NOTHING: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };

/** One letter per lot, read off the 1953 survey map; and how many surveys running still show it as orchard. */
type Land = { years: number[]; ground: string; last: string; owners: { label: string; ring: number[][] }[] };
const GROUND: Record<string, string> = {
  o: "The 1953 survey map prints orchard over this lot",
  e: "The 1953 survey map prints orchard over part of this lot",
  w: "The 1953 survey map prints woods or brush here",
  n: "The 1953 survey map prints no orchard here: open ground, buildings or a field",
  b: "This was already a built-up part of town on the 1953 survey map",
};
const inRing = (r: number[][], x: number, y: number) => {
  let k = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [a, b] = r[i];
    const [c, d] = r[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) k = !k;
  }
  return k;
};

const GROUPS = [
  ["owners", "Owners\u2019 maps, with the name on every parcel"],
  ["survey", "Government survey maps"],
  ["aerial", "Photographs from the air"],
  ["town", "Fire insurance map, with every building"],
] as const;
import { orchardSlug, type OrchardEntry } from "./OrchardRegistry";

type Pinned = OrchardEntry & { pin: { lon: number; lat: number; basis: string } };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/**
 * Today's ground with the past laid over it: a historic map you can fade in
 * and out, today's lot lines, the survey section grid, and a marker for each
 * orchard we can place.
 */
export function InteractiveMap({ overlays, orchards }: { overlays: Overlay[]; orchards: OrchardEntry[] }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MlMap | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [which, setWhich] = useState<string | null>(null);
  const [opacity, setOpacity] = useState(0.75);
  const [lots, setLots] = useState(false);
  const [sections, setSections] = useState(false);
  const [plots, setPlots] = useState(true);
  const [year, setYear] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [plotsReady, setPlotsReady] = useState(false);
  const land = useRef<Land | null>(null);
  const [pins, setPins] = useState(true);
  const [base, setBase] = useState<"photo" | "topo">("photo");
  const lotsLoaded = useRef(false);
  const show = useRef<(name: string) => void>(() => {});

  // The registry asks for an orchard to be shown: fly there and open its card.
  useEffect(() => {
    const on = (e: Event) => show.current((e as CustomEvent<string>).detail);
    window.addEventListener("orchard:show", on);
    return () => window.removeEventListener("orchard:show", on);
  }, []);

  useEffect(() => {
    let dead = false;
    let m: MlMap | undefined;
    (async () => {
      try {
        const ml = await import("maplibre-gl");
        if (dead || !box.current) return;
        ml.setWorkerUrl("/vendor/maplibre/maplibre-gl-worker.mjs");
        const usgs = (name: string) => ({
          type: "raster" as const,
          tiles: [`https://basemap.nationalmap.gov/arcgis/rest/services/${name}/MapServer/tile/{z}/{y}/{x}`],
          tileSize: 256,
          maxzoom: 16,
          attribution: "Base map: U.S. Geological Survey",
        });
        m = new ml.Map({
          container: box.current,
          center: [-122.0325, 37.2585],
          zoom: 13.2,
          minZoom: 10.5,
          maxZoom: 18,
          maxBounds: [[-122.2, 37.15], [-121.88, 37.37]],
          cooperativeGestures: true,
          attributionControl: { compact: true },
          style: {
            version: 8,
            sources: { photo: usgs("USGSImageryOnly"), topo: usgs("USGSTopo") },
            layers: [
              { id: "photo", type: "raster", source: "photo" },
              { id: "topo", type: "raster", source: "topo", layout: { visibility: "none" } },
            ],
          },
        });
        m.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
        m.addControl(new ml.ScaleControl({ unit: "imperial" }), "bottom-left");
        m.on("load", () => {
          if (dead || !m) return;
          m.addSource("lots", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
          m.addLayer({
            id: "lots",
            type: "line",
            source: "lots",
            layout: { visibility: "none" },
            paint: { "line-color": "#ffd23f", "line-width": ["interpolate", ["linear"], ["zoom"], 12, 0.3, 16, 1.4], "line-opacity": 0.9 },
          });
          m.addSource("plots", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
          m.addLayer(
            {
              id: "plots",
              type: "fill",
              source: "plots",
              paint: { "fill-color": "#f0709a", "fill-opacity": 0, "fill-outline-color": "rgba(255,255,255,0.35)" },
            },
            "lots",
          );
          m.addSource("sections", { type: "geojson", data: "/archive/maps/sections.json" });
          m.addLayer({
            id: "sections",
            type: "line",
            source: "sections",
            layout: { visibility: "none" },
            paint: { "line-color": "#4fd1ff", "line-width": 1.5, "line-dasharray": [3, 2] },
          });
          const pinned = orchards.filter((o): o is Pinned => !!(o as Pinned).pin);
          m.addSource("orchards", {
            type: "geojson",
            data: {
              type: "FeatureCollection",
              features: pinned.map((o) => ({
                type: "Feature" as const,
                geometry: { type: "Point" as const, coordinates: [o.pin.lon, o.pin.lat] },
                properties: {
                  name: o.name,
                  kind: o.kind ?? "",
                  owners: o.owners.join("; "),
                  crops: o.crops.join(", "),
                  acres: o.acres ?? "",
                  years: o.years ?? "",
                  basis: o.pin.basis,
                  pic: o.pictures?.[0]?.src ?? "",
                  alt: o.pictures?.[0]?.alt ?? "",
                  from: span(o.years)[0],
                  to: span(o.years)[1],
                },
              })),
            },
          });
          m.addSource("extent", { type: "geojson", data: NOTHING });
          m.addLayer({ id: "extent-fill", type: "fill", source: "extent", paint: { "fill-color": "#e0557f", "fill-opacity": 0.14 } });
          m.addLayer({ id: "extent", type: "line", source: "extent", paint: { "line-color": "#ffffff", "line-width": 2.5, "line-dasharray": [2, 1.5] } });
          const extent = (f: GeoJSON.Feature | null) =>
            (m?.getSource("extent") as unknown as { setData: (d: GeoJSON.FeatureCollection) => void } | undefined)?.setData(
              f ? { type: "FeatureCollection", features: [f] } : NOTHING,
            );
          m.addLayer({
            id: "orchard-on",
            type: "circle",
            source: "orchards",
            filter: ["==", ["get", "name"], ""],
            paint: { "circle-radius": 17, "circle-color": "#ffffff", "circle-opacity": 0.55, "circle-stroke-color": "#e0557f", "circle-stroke-width": 2 },
          });
          m.addLayer({
            id: "orchards",
            type: "circle",
            source: "orchards",
            layout: { "circle-sort-key": ["case", ["==", ["get", "kind"], "landowner"], 0, 1] },
            paint: {
              "circle-radius": ["case", ["==", ["get", "kind"], "landowner"], 6.5, 8],
              "circle-color": ["case", ["==", ["get", "kind"], "landowner"], "#f2c14e", "#e0557f"],
              "circle-stroke-color": "#ffffff",
              "circle-stroke-width": 2.5,
            },
          });
          let popup: InstanceType<typeof ml.Popup> | null = null;
          const openPopup = (p: Record<string, string>, at: [number, number]) => {
            if (!m) return;
            popup?.remove();
            m.setFilter("orchard-on", ["==", ["get", "name"], p.name]);
            const acres = Number(p.acres);
            const traced = OUTLINES[p.name];
            extent(
              traced
                ? { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [traced.ring] } }
                : acres > 0
                  ? ring(at[0], at[1], acres)
                  : null,
            );
            m.setPaintProperty("extent", "line-dasharray", traced ? [1, 0] : [2, 1.5]);
            popup = new ml.Popup({ maxWidth: "300px", offset: 14, anchor: "bottom", focusAfterOpen: false })
              .setLngLat(at)
              .setHTML(
                (p.pic ? `<img src="${esc(p.pic)}" alt="${esc(p.alt)}" style="display:block;width:100%;height:150px;object-fit:cover;object-position:50% 20%;margin-bottom:.6em">` : "") +
                  `<strong style="font-size:1.05rem">${esc(p.name)}</strong>` +
                  `<br><span style="opacity:.75">${esc([p.acres ? `${p.acres} acres` : "", p.years].filter(Boolean).join(" · "))}</span>` +
                  `<p style="margin:.5em 0 0"><b>Owners:</b> ${esc(p.owners)}</p>` +
                  (p.crops ? `<p style="margin:.3em 0 0"><b>Grew:</b> ${esc(p.crops)}</p>` : p.kind === "landowner" ? `<p style="margin:.3em 0 0">Landowner in 1914. What was grown is not known.</p>` : "") +
                  (traced
                    ? `<p style="margin:.5em 0 0;font-size:.85em;opacity:.75">The outline is the parcel lettered \u201c${esc(traced.label)}\u201d on the ${esc(traced.map)} map, traced by hand. The orchard may have been larger or smaller at other dates.</p>`
                    : Number(p.acres) > 0 ? `<p style="margin:.5em 0 0;font-size:.85em;opacity:.75">The dashed ring encloses ${esc(String(p.acres))} acres, to show its size. It is not the true boundary.</p>` : "") +
                  `<p style="margin:.5em 0 0;font-size:.85em;opacity:.75">${esc(p.basis)}. Marker positions are approximate.</p>` +
                  `<p style="margin:.6em 0 0"><a href="#${orchardSlug(p.name)}" data-orchard="${esc(p.name)}" style="color:#9c2f55;text-decoration:underline">Read the full entry and its sources</a></p>`,
              )
              .addTo(m);
            const mine = popup;
            popup.on("close", () => {
              if (popup !== mine || !m?.getLayer("orchard-on")) return;
              m.setFilter("orchard-on", ["==", ["get", "name"], ""]);
              extent(null);
            });
            popup.getElement()?.querySelector("a[data-orchard]")?.addEventListener("click", (ev) => {
              ev.preventDefault();
              window.dispatchEvent(new CustomEvent("orchard:open", { detail: p.name }));
            });
          };
          // Sit the marker low in the frame, so that its card has room above it.
          const low = (): [number, number] => [0, (box.current?.clientHeight ?? 600) * 0.4];
          m.on("click", "orchards", (e) => {
            const f = e.features?.[0];
            if (!f || !m) return;
            const spot = (f.geometry as GeoJSON.Point).coordinates as [number, number];
            m.easeTo({ center: spot, offset: low(), duration: 700, essential: false });
            openPopup(f.properties as Record<string, string>, spot);
          });
          show.current = (name: string) => {
            const o = pinned.find((x) => x.name === name);
            if (!o || !m) return;
            setPins(true);
            box.current?.scrollIntoView({ block: "center", behavior: "auto" });
            m.flyTo({ center: [o.pin.lon, o.pin.lat], zoom: Math.max(m.getZoom(), 14.6), offset: low(), duration: 1200, essential: false });
            openPopup(
              { name: o.name, kind: o.kind ?? "", owners: o.owners.join("; "), crops: o.crops.join(", "), acres: String(o.acres ?? ""), years: o.years ?? "", basis: o.pin.basis, pic: o.pictures?.[0]?.src ?? "", alt: o.pictures?.[0]?.alt ?? "" },
              [o.pin.lon, o.pin.lat],
            );
          };
          // Any lot can be asked what it was, unless a named orchard's marker was meant.
          m.on("click", "plots", (e) => {
            if (!m || !land.current || m.queryRenderedFeatures(e.point, { layers: ["orchards"] }).length) return;
            const f = e.features?.[0];
            if (!f) return;
            const { ground, last } = f.properties as { ground: string; last: number };
            const ys = land.current.years;
            const { lng, lat } = e.lngLat;
            const names = [
              ...Object.entries(OUTLINES).filter(([, o]) => inRing(o.ring, lng, lat)).map(([name, o]) => ({ name, label: o.label, map: o.map })),
              ...land.current.owners.filter((o) => inRing(o.ring, lng, lat)).map((o) => ({
                // Where an entry quotes this lettering, link to it.
                name: orchards.find((x) => x.sources.some((s) => s.scan === "mcmillan-1914" && s.quote === o.label))?.name ?? "",
                label: o.label,
                map: "1914",
              })),
            ].sort((a, b) => a.map.localeCompare(b.map));
            const then =
              last === 0 ? "" : last === ys.length ? `It is still orchard on the ${ys[last - 1]} sheet.` : last > 1 ? `Still orchard on the ${ys[last - 1]} sheet; gone from the ${ys[last]} one.` : `By the ${ys[1]} sheet the orchard is gone.`;
            popup?.remove();
            m.setFilter("orchard-on", ["==", ["get", "name"], ""]);
            extent({ type: "Feature", properties: {}, geometry: f.geometry });
            m.setPaintProperty("extent", "line-dasharray", [1, 0]);
            popup = new ml.Popup({ maxWidth: "300px", focusAfterOpen: false })
              .setLngLat(e.lngLat)
              .setHTML(
                `<strong style="font-size:1.05rem">${last ? "This was an orchard" : ground === "w" ? "Woods or brush in 1953" : "No orchard on the 1953 map"}</strong>` +
                  `<p style="margin:.5em 0 0">${GROUND[ground] ?? "The 1953 survey map does not cover this lot"}. ${then}</p>` +
                  (names.length
                    ? `<p style="margin:.6em 0 0"><b>Whose land it was</b></p><ul style="margin:.2em 0 0;padding:0;list-style:none">` +
                      names
                        .map((n) => `<li style="margin-top:.25em">${esc(n.map)}: ${n.name ? `<a href="#${orchardSlug(n.name)}" data-orchard="${esc(n.name)}" style="color:#9c2f55;text-decoration:underline">${esc(n.name)}</a>` : `lettered \u201c${esc(n.label)}\u201d`}</li>`)
                        .join("") +
                      `</ul>`
                    : "") +
                  `<p style="margin:.6em 0 0;font-size:.85em;opacity:.75">Read off the map by computer, so lots at an orchard\u2019s edge may be wrong.${names.length ? " Owners\u2019 outlines are traced by hand and approximate." : ""}</p>`,
              )
              .addTo(m);
            const mine = popup;
            popup.on("close", () => popup === mine && m?.getSource("extent") && extent(null));
            popup.getElement()?.querySelectorAll<HTMLElement>("a[data-orchard]").forEach((a) =>
              a.addEventListener("click", (ev) => {
                ev.preventDefault();
                window.dispatchEvent(new CustomEvent("orchard:open", { detail: a.dataset.orchard }));
              }),
            );
          });
          m.on("mouseenter", "plots", () => m && (m.getCanvas().style.cursor = "pointer"));
          m.on("mouseleave", "plots", () => m && (m.getCanvas().style.cursor = ""));
          m.on("mouseenter", "orchards", () => m && (m.getCanvas().style.cursor = "pointer"));
          m.on("mouseleave", "orchards", () => m && (m.getCanvas().style.cursor = ""));
          map.current = m;
          setReady(true);
        });
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    return () => {
      dead = true;
      map.current = null;
      m?.remove();
    };
  }, [overlays, orchards]);

  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    const vis = (id: string, on: boolean) => m.setLayoutProperty(id, "visibility", on ? "visible" : "none");
    // Old maps are fetched only when chosen: there are too many to load up front.
    for (const o of overlays) {
      partsOf(o).forEach((p, k) => {
        const id = `old-${o.id}-${k}`;
        if (o.id === which && !m.getSource(id)) {
          m.addSource(id, { type: "image", url: p.src, coordinates: p.corners });
          m.addLayer({ id, type: "raster", source: id, paint: { "raster-opacity": opacity, "raster-fade-duration": 0 } }, "lots");
        }
        if (!m.getLayer(id)) return;
        vis(id, o.id === which);
        m.setPaintProperty(id, "raster-opacity", opacity);
      });
    }
    vis("photo", base === "photo");
    vis("topo", base === "topo");
    vis("sections", sections);
    vis("orchards", pins);
    vis("orchard-on", pins);
    vis("extent", pins);
    vis("extent-fill", pins);
    // With an old map chosen, orchards on record around its year stay pink (1914 landowners gold); the rest turn white.
    const y = Number(overlays.find((o) => o.id === which)?.year);
    const live: ExpressionSpecification = ["all", ["<=", ["get", "from"], y + 3], [">=", ["get", "to"], y - 3]];
    const own = ["case", ["==", ["get", "kind"], "landowner"], "#f2c14e", "#e0557f"] as unknown as string;
    m.setPaintProperty("orchards", "circle-color", y ? ["case", live, own, "#ffffff"] : own);
    m.setPaintProperty("orchards", "circle-stroke-color", y ? ["case", live, "#ffffff", "#e0557f"] : "#ffffff");
    m.setLayoutProperty("orchards", "circle-sort-key", y ? ["case", live, 1, 0] : ["case", ["==", ["get", "kind"], "landowner"], 0, 1]);
    vis("lots", lots);
    if (lots && !lotsLoaded.current) {
      lotsLoaded.current = true;
      (m.getSource("lots") as unknown as { setData: (d: string) => void }).setData("/archive/maps/lots-today.json");
    }
  }, [ready, which, opacity, lots, sections, pins, base, overlays]);

  // The lots are a large file: fetched once, when the map is near the screen.
  useEffect(() => {
    const m = map.current;
    const el = box.current;
    if (!ready || !m || !el || !plots || land.current) return;
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        try {
          const [a, b] = await Promise.all(["lots-today", "lots-land"].map((f) => fetch(`/archive/maps/${f}.json`).then((r) => r.json())));
          if (map.current !== m) return;
          const rings = (a as GeoJSON.FeatureCollection<GeoJSON.MultiLineString>).features.flatMap((f) => f.geometry.coordinates);
          land.current = b as Land;
          (m.getSource("plots") as unknown as { setData: (d: GeoJSON.FeatureCollection) => void }).setData({
            type: "FeatureCollection",
            features: rings.map((ring, i) => ({
              type: "Feature",
              properties: { ground: land.current!.ground[i], last: Number(land.current!.last[i]) },
              geometry: { type: "Polygon", coordinates: [ring] },
            })),
          });
          setPlotsReady(true);
        } catch {
          setPlots(false);
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ready, plots]);

  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    m.setLayoutProperty("plots", "visibility", plots ? "visible" : "none");
    const standing: ExpressionSpecification = [">", ["get", "last"], year];
    m.setPaintProperty("plots", "fill-color", ["case", standing, "#f0709a", "#efe3cf"]);
    m.setPaintProperty("plots", "fill-opacity", ["case", standing, which ? 0.4 : 0.62, [">", ["get", "last"], 0], which ? 0.15 : 0.4, 0]);
  }, [ready, plots, year, which]);

  // Play the four surveys through, one after another, and stop on the last.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => (year < COUNTS.years.length - 1 ? setYear(year + 1) : setPlaying(false)), 1500);
    return () => clearTimeout(t);
  }, [playing, year]);

  const current = overlays.find((o) => o.id === which);
  /** Choose a sheet and, when it lies off screen, move the map to it. */
  const pick = (o: (typeof overlays)[number]) => {
    setWhich(o.id);
    // The buttons sit under the map: bring it back into view to show the change.
    box.current?.scrollIntoView({ block: "center", behavior: document.documentElement.classList.contains("still") || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    const m = map.current;
    if (!m) return;
    const all = partsOf(o).flatMap((p) => p.corners);
    const lons = all.map((c) => c[0]);
    const lats = all.map((c) => c[1]);
    const w = Math.min(...lons), e = Math.max(...lons), s = Math.min(...lats), n = Math.max(...lats);
    const v = m.getBounds();
    const centre: [number, number] = [(w + e) / 2, (s + n) / 2];
    const inView = v.contains(centre) && (v.contains([w, n]) || v.contains([e, s]) || v.contains([w, s]) || v.contains([e, n]));
    // A sheet that would be a speck at this zoom is zoomed to as well.
    const small = (e - w) < (v.getEast() - v.getWest()) / 6;
    if (!inView || small) {
      const still = document.documentElement.classList.contains("still") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      m.fitBounds([[w, s], [e, n]], { padding: 24, duration: still ? 0 : 900, essential: false });
    }
  };
  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-2 text-left transition-colors duration-300 ${
      on ? "border-ink bg-ink text-paper" : "border-rule text-ink-soft hover:border-ink hover:text-ink"
    }`;
  const check = "flex cursor-pointer items-center gap-2.5 text-[0.98rem] text-ink-soft";

  return (
    <div>
      <div className="border-t border-rule py-6">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div aria-live="polite">
            <p className="label text-ink-faint">Today&rsquo;s lots that were orchard in {COUNTS.years[year]}</p>
            <p className="display mt-1 text-[clamp(2.6rem,6vw,4.4rem)] leading-none tabular-nums text-blossom-ink">
              {COUNTS.orchard[year].toLocaleString("en-US")}{" "}
              <span className="ml-1 text-[0.32em] text-ink-faint">of {COUNTS.total.toLocaleString("en-US")}</span>
            </p>
          </div>
          <div role="group" aria-label="Year of the survey map" className="flex flex-wrap items-center gap-2">
            {COUNTS.years.map((y, i) => (
              <button
                key={y}
                type="button"
                aria-pressed={plots && year === i}
                onClick={() => {
                  setPlaying(false);
                  setPlots(true);
                  setYear(i);
                }}
                className={`display rounded-full border px-4 py-2 text-[1.1rem] leading-none tabular-nums transition-colors duration-300 ${plots && year === i ? "border-ink bg-ink text-paper" : "border-rule text-ink-soft hover:border-ink hover:text-ink"}`}
              >
                {y}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                if (playing) return setPlaying(false);
                setPlots(true);
                setYear(0);
                setPlaying(true);
              }}
              className="label rounded-full border border-blossom-deep/60 px-4 py-2.5 text-blossom-ink transition-colors duration-300 hover:bg-blossom/15"
            >
              {playing ? "Stop" : "Watch them go"}
            </button>
          </div>
        </div>
        <div aria-hidden className="mt-5 h-2 overflow-hidden rounded-full bg-rule/60">
          <div className="h-full rounded-full bg-[#f0709a] transition-[width] duration-1000 ease-[var(--ease-bloom)] motion-reduce:transition-none" style={{ width: `${(COUNTS.orchard[year] / COUNTS.total) * 100}%` }} />
        </div>
        <p className="mt-4 max-w-3xl text-[0.98rem] leading-relaxed text-ink-soft">
          Pink lots were still orchard; cream ones had been. Tap any lot to ask what it was. Not every plot was orchard: in 1953 about{" "}
          {COUNTS.woods.toLocaleString("en-US")} were woods or brush, and others were already village, houses or open fields. Some of those had been orchard before.
        </p>
      </div>
      <div className="bleed relative mt-4 h-[72svh] min-h-[420px] border-y border-rule bg-[#ddd6c8] sm:border">
        <div ref={box} role="application" aria-label="Interactive map of Saratoga with historic maps laid over the present day" className="h-full w-full" />
        {failed && (
          <p className="absolute inset-0 flex items-center justify-center p-8 text-center text-ink-soft">
            The interactive map could not start in this browser. The same maps are in the viewer below.
          </p>
        )}
      </div>

      <p className="mt-4 max-w-3xl text-[0.98rem] leading-relaxed text-ink-soft">
        {current ? (
          <>
            <strong className="font-medium text-ink">{current.year}:</strong> {current.label}. {current.fit}{" "}
            {pins && `Pink markers are orchards on record around ${current.year}, and gold ones landowners of 1914; white ones have no record for that year.`}
          </>
        ) : (
          "Today from the air. Choose a year to lay an old map over it."
        )}{" "}
        On a phone, use two fingers to move the map.
      </p>

      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
        <label className={check}>
          <input type="checkbox" checked={plots} onChange={(e) => setPlots(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          Every lot that was orchard{plots && ready && !plotsReady ? " (loading…)" : ""}
        </label>
        <label className={check}>
          <input type="checkbox" checked={pins} onChange={(e) => setPins(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          Orchards we can place
        </label>
        <label className={check}>
          <input type="checkbox" checked={lots} onChange={(e) => setLots(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          Lot lines today
        </label>
        <label className={check}>
          <input type="checkbox" checked={sections} onChange={(e) => setSections(e.target.checked)} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          Survey sections (one mile square)
        </label>
        <label className={check}>
          <input type="checkbox" checked={base === "topo"} onChange={(e) => setBase(e.target.checked ? "topo" : "photo")} className="h-4 w-4 accent-[var(--color-blossom-deep)]" />
          Street map instead of aerial photo
        </label>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <fieldset>
          <legend className="label text-ink-faint">Lay an old map over today</legend>
          {GROUPS.map(([g, name]) => {
            const set = overlays.filter((o) => o.group === g);
            if (set.length === 0) return null;
            return (
              <div key={g} className="mt-3">
                <p className="text-[0.86rem] text-ink-faint">{name}</p>
                <div className="-mx-1 mt-1.5 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
                  {set.map((o) => (
                    <button key={o.id} type="button" aria-pressed={which === o.id} onClick={() => pick(o)} className={`${chip(which === o.id)} shrink-0 whitespace-nowrap`}>
                      <span className="display block text-[1.1rem] leading-none tabular-nums">{o.year}</span>
                      <span className="label mt-1 block text-[0.58rem]">{o.area}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          <button type="button" aria-pressed={which === null} onClick={() => setWhich(null)} className={`${chip(which === null)} mt-3`}>
            <span className="label">None</span>
          </button>
        </fieldset>
        <label className="block lg:w-64">
          <span className="label text-ink-faint">Fade between then and now</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={opacity}
            disabled={!which}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--color-blossom-deep)]"
          />
        </label>
      </div>
    </div>
  );
}
