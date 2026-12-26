import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "./Reveal";

export function GalleryHeading({
  number,
  kicker,
  title,
  children,
  tone = "light",
}: {
  number: string;
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  tone?: "light" | "dark";
}) {
  const sub = tone === "dark" ? "text-paper/60" : "text-ink-faint";
  const rule = tone === "dark" ? "bg-paper/25" : "bg-rule";
  const body = tone === "dark" ? "text-paper/75" : "text-ink-soft";
  return (
    <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className={`label flex items-center gap-4 ${sub}`} data-reveal="fade">
        <span>Gallery {number}</span>
        <span data-reveal="rule" className={`h-px flex-1 ${rule}`} />
        <span>{kicker}</span>
      </div>
      <h2
        data-reveal
        style={{ "--i": 1 } as CSSProperties}
        className="display mt-8 max-w-5xl text-[clamp(2.4rem,6.2vw,5.2rem)]"
      >
        {title}
      </h2>
      {children && (
        <div
          data-reveal
          style={{ "--i": 2 } as CSSProperties}
          className={`mt-6 max-w-2xl text-[1.2rem] leading-relaxed ${body}`}
        >
          {children}
        </div>
      )}
    </Reveal>
  );
}
