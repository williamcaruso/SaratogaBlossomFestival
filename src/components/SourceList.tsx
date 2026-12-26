import { SCANS } from "@/content/scans";
import type { Source } from "@/content/types";
import { Zoomable } from "./Lightbox";

/**
 * A run of citations. Each links out to where we found it and, where we have
 * one, opens our own saved copy of the page: links do not last forever.
 */
export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <>
      {sources.map((s, i) => {
        const plates = s.scan ? SCANS[s.scan] : undefined;
        return (
          <span key={s.label + i}>
            {i > 0 && " · "}
            {s.url ? (
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                data-ext
                className="underline decoration-rule underline-offset-2 transition-colors hover:text-blossom-ink"
              >
                {s.label}
              </a>
            ) : (
              s.label
            )}
            {plates && (
              <Zoomable
                plates={plates}
                label={`View our saved copy of ${s.label}`}
                className="ml-1.5 !inline-flex items-center gap-1 align-baseline text-blossom-ink underline decoration-blossom/60 underline-offset-2 transition-colors hover:text-ink"
              >
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden>
                  <path d="M2 1h5.5L10 3.5V11H2z M7.5 1v2.5H10" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>
                saved copy
              </Zoomable>
            )}
          </span>
        );
      })}
    </>
  );
}
