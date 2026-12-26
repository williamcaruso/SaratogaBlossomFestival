import type { CSSProperties } from "react";
import { SITE } from "@/content/site";
import { CREDITS } from "@/content/today";
import { Blossom, LOOKS } from "./Blossom";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer className="relative bg-night text-paper">
      <Reveal className="mx-auto max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pt-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <svg viewBox="-60 -40 120 80" className="h-16 w-24" aria-hidden>
              <Blossom id="ft0" x={-34} y={6} r={17} look={LOOKS.apricot} delay={0.1} turn={10} />
              <Blossom id="ft1" x={0} y={-8} r={24} look={LOOKS.prune} delay={0.25} turn={-14} />
              <Blossom id="ft2" x={36} y={8} r={17} look={LOOKS.peach} delay={0.4} turn={30} />
            </svg>
            <h2 data-reveal className="display mt-8 max-w-2xl text-[clamp(2.2rem,5vw,4rem)]">
              This museum is <em className="text-blossom">unfinished</em> — on purpose.
            </h2>
            <p data-reveal style={{ "--i": 1 } as CSSProperties} className="mt-6 max-w-xl text-[1.14rem] leading-relaxed text-paper/70">
              Many festival years are still thin in the record. If your family kept a
              program, a ribbon, a snapshot or a story, we would love to add it — with
              credit — so the next visitor finds a fuller picture than you did.
            </p>
            {SITE.contactEmail && (
              <p data-reveal style={{ "--i": 2 } as CSSProperties} className="mt-8">
                <a
                  href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("A record for the Blossom Festival museum")}`}
                  className="label inline-flex items-center gap-3 rounded-full border border-paper/40 px-6 py-3.5 transition-colors duration-500 hover:border-blossom hover:bg-blossom hover:text-night"
                >
                  Share a record
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                    <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </a>
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <p data-reveal className="label text-paper/65">
              Sources &amp; credits
            </p>
            <ul className="mt-5 space-y-3 text-[0.98rem] leading-snug text-paper/70">
              {CREDITS.map((c, i) => (
                <li key={c.label} data-reveal style={{ "--i": 1 + i * 0.5 } as CSSProperties}>
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noreferrer" data-ext className="text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:text-blossom">
                      {c.label}
                    </a>
                  ) : (
                    <span className="text-paper">{c.label}</span>
                  )}
                  {c.note && <span> — {c.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-paper/15 pt-8 text-[0.9rem] text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE.madeBy}</p>
          <p>
            <a href="#top" className="label transition-colors hover:text-blossom">
              Back to the entrance ↑
            </a>
          </p>
        </div>
        <p className="mt-6 max-w-3xl text-[0.82rem] leading-relaxed text-paper/60">
          Historical photographs and documents are reproduced for education. Credits
          are given where known; if you hold rights to an image or can correct a
          caption, please tell us and we will put it right. Some festival-era
          language, including the 1912 pageant&rsquo;s portrayals and the 1913 “Oriental
          Fête,” reflects its time and is presented as a historical record.
        </p>
      </Reveal>
    </footer>
  );
}
