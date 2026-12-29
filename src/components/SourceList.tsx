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
            {i > 0 && "; "}
            {s.url ? (
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                data-ext
                className="link"
              >
                {s.label}
              </a>
            ) : (
              s.label
            )}
            {plates && (
              <span className="whitespace-nowrap">
                {" ["}
                <Zoomable
                  plates={plates}
                  label={`View our saved copy of ${s.label}`}
                  className="link !inline align-baseline"
                >
                  saved copy
                </Zoomable>
                {"]"}
              </span>
            )}
          </span>
        );
      })}
    </>
  );
}
