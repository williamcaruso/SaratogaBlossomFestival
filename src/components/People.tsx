import { PEOPLE, ROLLS } from "@/content/people";
import { RollCall } from "./RollCall";
import { SourceList } from "./SourceList";

/** The founder at length, everyone else as an index, then the printed rolls. */
export function People() {
  const lead = PEOPLE.filter((p) => p.featured);
  const rest = PEOPLE.filter((p) => !p.featured);
  const names = ROLLS.reduce((n, r) => n + r.groups.reduce((m, g) => m + g.members.length, 0), 0);

  return (
    <section id="people" className="sheet part">
      <div className="rows">
        <h2 className="head">The people who ran it</h2>
        <p className="lead" style={{ marginTop: "var(--space-s)" }}>
          A minister, a senator, the keeper of the village hall, a schoolteacher, a Welsh tenor
          and, in the printed committee lists, most of the village.
        </p>
      </div>

      {lead.map((p) => (
        <article key={p.name} className="rows" style={{ marginTop: "var(--space-l)" }}>
          <div className="stack-xs">
            <h3 className="subhead">{p.name}</h3>
            <p className="entry-line">
              {p.role}. <span className="figures">{p.years}</span>
            </p>
            <p>{p.bio}</p>
          </div>
          {p.sources && p.sources.length > 0 && (
            <p className="note at-note">
              <i>Sources.</i> <SourceList sources={p.sources} />
            </p>
          )}
        </article>
      ))}

      <div className="rows" data-stop style={{ marginTop: "var(--space-xl)" }}>
        <ul className="index at-wide">
          {rest.map((p) => (
            <li key={p.name} className="stack-xs">
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-lead)", lineHeight: 1.2 }}>{p.name}</h3>
              <p className="small" style={{ fontStyle: "italic", color: "var(--color-accent)" }}>
                {p.role}
                {p.years && (
                  <>
                    . <span className="figures">{p.years}</span>
                  </>
                )}
              </p>
              <p className="small">{p.bio}</p>
              {p.sources && p.sources.length > 0 && (
                <p className="note">
                  <SourceList sources={p.sources} />
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div id="roll-call" className="rows" data-stop style={{ marginTop: "var(--space-xl)" }}>
        <h3 className="subhead">The committee rolls</h3>
        <p style={{ marginTop: "var(--space-xs)" }}>
          {names} names from the three programs we hold, transcribed as printed. Spellings follow
          the page, including its inconsistencies. Is your family here?
        </p>
        <div className="at-wide" style={{ marginTop: "var(--space-m)" }}>
          <RollCall rolls={ROLLS} />
        </div>
      </div>
    </section>
  );
}
