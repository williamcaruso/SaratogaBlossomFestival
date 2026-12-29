import { SITE } from "@/content/site";
import { CREDITS } from "@/content/today";

export function Footer() {
  return (
    <footer className="sheet colophon ruled-double">
      <div className="rows">
        <div className="stack-s">
          <h2 className="subhead">What is still missing</h2>
          <p>
            Many festival years are still thin in the record. If your family kept a program, a
            ribbon, a snapshot or a story, we would like to add it, with credit, so the next reader
            finds more than you did.
          </p>
          {SITE.contactEmail && (
            <p className="text">
              Write to{" "}
              <a href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("A record for the Blossom Festival museum")}`}>
                {SITE.contactEmail}
              </a>
              .
            </p>
          )}
        </div>

        <div className="at-note stack-xs">
          <h2 className="small" style={{ fontStyle: "italic", color: "var(--color-accent)" }}>
            Sources and credits
          </h2>
          <ul className="note stack-xs">
            {CREDITS.map((c) => (
              <li key={c.label}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" data-ext>
                    {c.label}
                  </a>
                ) : (
                  <span style={{ color: "var(--color-ink)" }}>{c.label}</span>
                )}
                {c.note && <span>: {c.note}</span>}
              </li>
            ))}
          </ul>
        </div>

        <p className="note" style={{ marginTop: "var(--space-l)", paddingTop: "var(--space-s)", borderTop: "1px solid var(--color-rule)" }}>
          Historical photographs and documents are reproduced for education. Credits
          are given where known; if you hold rights to an image or can correct a
          caption, please tell us and we will put it right. Some festival-era
          language, including the 1912 pageant&rsquo;s portrayals and the 1913 “Oriental
          Fête,” reflects its time and is presented as a historical record.
        </p>
        <p className="note" style={{ marginTop: "var(--space-s)" }}>
          {SITE.madeBy} <a href="#top">Back to the top</a>
        </p>
      </div>
    </footer>
  );
}
