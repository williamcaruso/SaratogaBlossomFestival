import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Zoomable } from "@/components/Lightbox";
import { MotionPrefs } from "@/components/MotionPrefs";
import { PROGRAMS } from "@/content/archive";
import { LINKED, REGISTRY_LINKED, REGISTRY_SAVED, SAVED, UNLINKED, type Citation } from "@/content/library";
import { SCANS } from "@/content/scans";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "The Library: sources and saved copies",
  description:
    "Every newspaper, magazine and record the Saratoga Blossom Festival museum cites, with our own saved copy of each page.",
  alternates: { canonical: "/library" },
};

function Cited({ cited }: { cited: Citation[] }) {
  // A map sheet can stand behind forty orchards: show the first few and fold the rest away.
  const first = cited.slice(0, 6);
  const rest = cited.slice(6);
  const link = (c: Citation) => (
    <Link href={c.href} className="text-blossom-ink underline decoration-blossom/60 underline-offset-2 hover:text-ink">
      {c.text}
    </Link>
  );
  if (rest.length > 0) {
    return (
      <div className="mt-2 text-[0.9rem] leading-snug text-ink-faint">
        <p>
          Cited for{" "}
          {first.map((c, i) => (
            <span key={c.href + c.text}>
              {i > 0 && ", "}
              {link(c)}
            </span>
          ))}
        </p>
        <details className="mt-1">
          <summary className="cursor-pointer hover:text-blossom-ink">and {rest.length} more</summary>
          <p className="mt-1">
            {rest.map((c, i) => (
              <span key={c.href + c.text}>
                {i > 0 && ", "}
                {link(c)}
              </span>
            ))}
          </p>
        </details>
      </div>
    );
  }
  return (
    <p className="mt-2 text-[0.9rem] leading-snug text-ink-faint">
      Cited for{" "}
      {cited.map((c, i) => (
        <span key={c.href + c.text}>
          {i > 0 && ", "}
          <Link href={c.href} className="text-blossom-ink underline decoration-blossom/60 underline-offset-2 hover:text-ink">
            {c.text}
          </Link>
        </span>
      ))}
    </p>
  );
}

export default function LibraryPage() {
  return (
    <MotionPrefs>
      <a href="#main" className="skip-link label">
        Skip to the library
      </a>
      <header className="border-b border-rule">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="font-display text-[1.02rem] tracking-tight">
            Saratoga Blossom Festival
            <span className="ml-2 hidden text-ink-faint sm:inline">· Virtual Museum</span>
          </Link>
          <Link href="/" className="label link pb-0.5 text-ink">
            ← Back to the museum
          </Link>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-5 pb-28 pt-16 outline-none sm:px-8 sm:pt-24">
        <p className="label text-blossom-ink">The Library</p>
        <h1 className="display mt-3 max-w-4xl text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.02]">
          Where every fact on these walls <em className="text-blossom-ink">came from</em>
        </h1>
        <p className="mt-6 max-w-2xl text-[1.12rem] leading-relaxed text-ink-soft">
          Links do not last forever, so we keep our own copy of the pages we cite. Open any
          clipping to read the passage itself, then turn to the full page it was cut from.
          Each entry says which part of the museum relies on it.
        </p>
        <p className="label mt-6 text-ink-faint">
          {SAVED.length + REGISTRY_SAVED.length} saved copies · {LINKED.length + UNLINKED.length + REGISTRY_LINKED.length} other sources ·{" "}
          {PROGRAMS.length} original programs
        </p>

        <section aria-labelledby="saved" className="mt-16">
          <h2 id="saved" className="display text-[clamp(1.7rem,3vw,2.3rem)]">
            Saved copies
          </h2>
          <p className="mt-2 max-w-2xl text-ink-soft">
            Newspapers, magazines and books of the festival years, in order of publication. Scanned by the Internet Archive.
          </p>
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SAVED.map((s) => {
              const plates = SCANS[s.scan!];
              const first = plates[0];
              return (
                <li key={s.key}>
                  <Zoomable plates={plates} label={`Open our saved copy of ${s.label}`} className="w-full">
                    <span className="block aspect-[4/3] overflow-hidden border border-rule bg-paper-deep">
                      <Image
                        src={first.src}
                        width={first.w}
                        height={first.h}
                        alt=""
                        sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw"
                        className="photo h-full w-full object-cover object-top"
                      />
                    </span>
                  </Zoomable>
                  <h3 className="mt-3 font-display text-[1.12rem] leading-snug">{s.label}</h3>
                  <Cited cited={s.cited} />
                  {s.url && (
                    <p className="mt-1 text-[0.9rem]">
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        data-ext
                        className="text-ink-faint underline decoration-rule underline-offset-2 hover:text-blossom-ink"
                      >
                        Original at the Internet Archive
                      </a>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="linked" className="mt-24 border-t border-rule pt-12">
          <h2 id="linked" className="display text-[clamp(1.7rem,3vw,2.3rem)]">
            Other sources
          </h2>
          <p className="mt-2 max-w-2xl text-ink-soft">
            Records held by libraries, museums and historians. We link to them and have not copied them.
          </p>
          <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {[...LINKED, ...UNLINKED].map((s) => (
              <li key={s.key} className="border-b border-rule pb-5">
                {s.url ? (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    data-ext
                    className="font-display text-[1.12rem] leading-snug underline decoration-rule underline-offset-4 hover:text-blossom-ink"
                  >
                    {s.label}
                  </a>
                ) : (
                  <span className="font-display text-[1.12rem] leading-snug">{s.label}</span>
                )}
                <Cited cited={s.cited} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="orchards" className="mt-24 border-t border-rule pt-12">
          <h2 id="orchards" className="display text-[clamp(1.7rem,3vw,2.3rem)]">
            Behind the orchard registry
          </h2>
          <p className="mt-2 max-w-2xl text-ink-soft">
            The maps, atlas pages, county histories and farm papers that the{" "}
            <Link href="/orchards" className="text-blossom-ink underline decoration-blossom/60 underline-offset-2 hover:text-ink">
              Orchard Map
            </Link>{" "}
            rests on. Open one to read each passage we quote, then the whole page. Each lists the orchards that rely on it.
          </p>
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {REGISTRY_SAVED.map((s) => {
              const page = s.plates[s.plates.length - 1];
              return (
                <li key={s.key}>
                  <Zoomable plates={s.plates} label={`Open our saved copy of ${s.label}`} className="w-full">
                    <span className="block aspect-[4/3] overflow-hidden border border-rule bg-paper-deep">
                      <Image
                        src={page.src}
                        width={page.w}
                        height={page.h}
                        alt=""
                        sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw"
                        className="photo h-full w-full object-cover object-top"
                      />
                    </span>
                  </Zoomable>
                  <h3 className="mt-3 font-display text-[1.05rem] leading-snug">{s.label}</h3>
                  <Cited cited={s.cited} />
                  <p className="mt-1 text-[0.9rem]">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      data-ext
                      className="text-ink-faint underline decoration-rule underline-offset-2 hover:text-blossom-ink"
                    >
                      Original at its home library
                    </a>
                  </p>
                </li>
              );
            })}
          </ul>
          <h3 className="label mt-16 text-ink-faint">Linked, not copied</h3>
          <p className="mt-2 max-w-2xl text-ink-soft">
            Recent work by the City of Saratoga, the Saratoga Historical Foundation and others. It is theirs, so we link to it.
          </p>
          <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {REGISTRY_LINKED.map((s) => (
              <li key={s.key} className="border-b border-rule pb-5">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  data-ext
                  className="font-display text-[1.05rem] leading-snug underline decoration-rule underline-offset-4 hover:text-blossom-ink"
                >
                  {s.label}
                </a>
                <Cited cited={s.cited} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="programs" className="mt-24 border-t border-rule pt-12">
          <h2 id="programs" className="display text-[clamp(1.7rem,3vw,2.3rem)]">
            Original programs
          </h2>
          <p className="mt-2 max-w-2xl text-ink-soft">
            The printed programs in our own collection, photographed page by page.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {PROGRAMS.map((p) => (
              <li key={p.id}>
                <Zoomable plates={p.pages} label={`Open the ${p.year} program`} className="w-full">
                  <span className="block aspect-[4/3] overflow-hidden border border-rule bg-paper-deep">
                    <Image
                      src={p.pages[0].src}
                      width={p.pages[0].w}
                      height={p.pages[0].h}
                      alt=""
                      sizes="(min-width: 640px) 30vw, 92vw"
                      className="photo h-full w-full object-cover object-top"
                    />
                  </span>
                </Zoomable>
                <h3 className="mt-3 font-display text-[1.12rem] leading-snug">
                  {p.ordinal} Blossom Festival program, {p.year}
                </h3>
                <p className="mt-1 text-[0.9rem] text-ink-faint">
                  {p.date} · {p.pages.length} pages ·{" "}
                  <Link href={`/#program-${p.id}`} className="text-blossom-ink underline decoration-blossom/60 underline-offset-2 hover:text-ink">
                    Read it in the Archive
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-24 max-w-2xl border-t border-rule pt-8 text-[0.95rem] leading-relaxed text-ink-soft">
          Hold a program, a clipping or a family photograph that belongs here? Write to{" "}
          <a href={`mailto:${SITE.contactEmail}`} className="text-blossom-ink underline underline-offset-2">
            {SITE.contactEmail}
          </a>
          .
        </p>
      </main>
    </MotionPrefs>
  );
}
