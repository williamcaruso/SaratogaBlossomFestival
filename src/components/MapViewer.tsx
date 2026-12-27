"use client";

import { useRef, useState } from "react";
import type { HistoricMap } from "@/content/maps";

const ZOOMS = [1, 2, 4];

/** One historic map at a time, chosen by year, in a frame you can zoom and drag around. */
export function MapViewer({ maps }: { maps: HistoricMap[] }) {
  const [at, setAt] = useState(maps.findIndex((m) => m.id === "1939"));
  const [zoom, setZoom] = useState(1);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; l: number; t: number } | null>(null);
  const map = maps[at];

  const pick = (i: number) => {
    setAt(i);
    setZoom(1);
    frame.current?.scrollTo({ left: 0, top: 0 });
  };

  const setZoomKeepingCentre = (z: number) => {
    const el = frame.current;
    if (!el) return setZoom(z);
    const cx = (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth;
    const cy = (el.scrollTop + el.clientHeight / 2) / el.scrollHeight;
    setZoom(z);
    requestAnimationFrame(() => {
      el.scrollLeft = cx * el.scrollWidth - el.clientWidth / 2;
      el.scrollTop = cy * el.scrollHeight - el.clientHeight / 2;
    });
  };

  return (
    <div>
      <div role="group" aria-label="Choose a map by year" className="no-scrollbar bleed flex gap-2 overflow-x-auto px-5 pb-1 sm:px-0">
        {maps.map((m, i) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={i === at}
            onClick={() => pick(i)}
            className={`shrink-0 rounded-full border px-4 py-2 text-left transition-colors duration-300 ${
              i === at ? "border-ink bg-ink text-paper" : "border-rule text-ink-soft hover:border-ink hover:text-ink"
            }`}
          >
            <span className="display block text-[1.15rem] leading-none tabular-nums">{m.year}</span>
            <span className="label mt-1 block text-[0.6rem]">{m.kind}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h3 className="display text-[1.5rem] leading-tight sm:text-[1.9rem]">{map.title}</h3>
        <div role="group" aria-label="Zoom" className="flex overflow-hidden rounded-full border border-rule">
          {ZOOMS.map((z) => (
            <button
              key={z}
              type="button"
              aria-pressed={z === zoom}
              onClick={() => setZoomKeepingCentre(z)}
              className={`label px-4 py-2 transition-colors ${z === zoom ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"}`}
            >
              {z === 1 ? "Fit" : `${z}×`}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={frame}
        tabIndex={0}
        role="group"
        aria-label={`${map.title}. Scroll or drag to move around the map.`}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || zoom === 1) return;
          const el = e.currentTarget;
          drag.current = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop };
          el.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          e.currentTarget.scrollLeft = drag.current.l - (e.clientX - drag.current.x);
          e.currentTarget.scrollTop = drag.current.t - (e.clientY - drag.current.y);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        className={`bleed mt-4 max-h-[78svh] overflow-auto border-y border-rule bg-[#ebe4d6] outline-offset-4 sm:border ${
          zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""
        }`}
      >
        {/* A plain image: these are large scans, shown at their own resolution when zoomed. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={map.id}
          src={zoom === 1 ? map.thumb : map.src}
          width={map.w}
          height={map.h}
          alt={map.alt}
          draggable={false}
          style={{ width: `${zoom * 100}%`, maxWidth: "none" }}
          className="block h-auto select-none"
        />
      </div>

      <p className="mt-4 max-w-3xl text-[1.02rem] leading-relaxed text-ink-soft">{map.note}</p>
      <p className="mt-2 max-w-3xl text-[0.86rem] leading-snug text-ink-faint">
        {map.credit}{" "}
        <a href={map.url} target="_blank" rel="noreferrer" className="text-blossom-ink underline decoration-blossom/60 underline-offset-2 hover:text-ink">
          View at the source
        </a>
        {" · "}
        <a href={map.src} target="_blank" rel="noreferrer" className="text-blossom-ink underline decoration-blossom/60 underline-offset-2 hover:text-ink">
          Open our full-size copy
        </a>
      </p>
    </div>
  );
}
