import Link from "next/link";
import { photo } from "@/content/archive";
import { BLOSSOMS } from "@/content/blossoms";
import { Figure } from "./Figure";
import { Sprig } from "./Sprig";

const MONTHS = ["February", "March", "April"];

/** The six fruit trees and when each flowers, as one comparative table. */
export function Orchard() {
  const panorama = photo("panorama-1919");
  return (
    <section id="blossoms" className="sheet part">
      <div className="rows">
        <h2 className="head">What was in bloom, and when</h2>
        <p className="lead" style={{ marginTop: "var(--space-s)" }}>
          The festival had no fixed date. Each year it was set by the state of the bloom, which
          moved through the valley from the first almond in February to the last pear in April.
        </p>
        <Figure
          plate={panorama}
          sizes="(min-width: 72rem) 68rem, 100vw"
          className="at-wide"
        />
      </div>

      <div className="rows" data-stop style={{ marginTop: "var(--space-l)" }}>
        <p className="note">
          Six kinds of tree, in the order they flower. Select a drawing to watch the flower open.
        </p>
      </div>
      {BLOSSOMS.map((b, i) => (
        <article key={b.species} className={`rows bloom-row ${i === 0 ? "first" : ""}`}>
          <div className="at-margin bloom-sprig">
            <Sprig species={b.species} name={b.name} />
          </div>
          <div className="stack-xs">
            <h3 className="subhead">
              {b.name} <i className="small" style={{ color: "var(--color-ink-faint)" }}>{b.latin}</i>
            </h3>
            <p>{b.note}</p>
            <p className="note">{b.color}.</p>
          </div>
          <div className="at-note stack-xs">
            <div className="bloom-scale" aria-hidden>
              {MONTHS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <div className="bloom-bar" aria-hidden>
              <span style={{ left: `${b.window[0] * 100}%`, width: `${(b.window[1] - b.window[0]) * 100}%` }} />
            </div>
            <p className="small" style={{ color: "var(--color-accent)" }}>
              <i>In bloom:</i> {b.when}
            </p>
          </div>
        </article>
      ))}

      <div className="rows ruled" style={{ paddingTop: "var(--space-m)" }}>
        <p className="note">
          Windows are approximate for the Santa Clara Valley and shift by weeks with
          the weather. The surviving programs show it: the festival fell on April 8 in
          1902, March 23 in 1912, March 29 in 1913 and April 5 in 1919.
        </p>
        <p className="text" style={{ marginTop: "var(--space-m)" }}>
          Whose trees were they? <Link href="/orchards">The orchard map shows who grew what, and where</Link>.
        </p>
      </div>
    </section>
  );
}
