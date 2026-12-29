import { LINKS, ORCHARD_PHOTOS, ORCHARD_URL, TODAY } from "@/content/today";
import { Figure } from "./Figure";

/** The orchard that is left, and where to go. */
export function Today() {
  const [lead, ...rest] = ORCHARD_PHOTOS;

  return (
    <section id="today" className="sheet part">
      <article className="rows">
        <h2 className="head">{TODAY.title}</h2>
        <p className="lead" style={{ marginTop: "var(--space-s)" }}>
          {TODAY.lede}
        </p>
        <Figure plate={lead} plates={ORCHARD_PHOTOS} sizes="(min-width: 72rem) 60rem, 100vw" className="at-text-note" />
        <div className="text" style={{ marginTop: "var(--space-m)" }}>
          {TODAY.story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        {TODAY.facts.length > 0 && (
          <dl className="facts at-note" style={{ marginTop: "var(--space-m)" }}>
            {TODAY.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="text" style={{ marginTop: "var(--space-m)" }}>
          <a href={ORCHARD_URL} target="_blank" rel="noreferrer" data-ext>
            Visiting the Heritage Orchard: the City of Saratoga&rsquo;s page
          </a>
        </p>
      </article>

      <div className="rows" data-stop style={{ marginTop: "var(--space-l)" }}>
        <div className="plates at-wide">
          {rest.map((ph, i) => (
            <Figure key={ph.src} plate={ph} plates={ORCHARD_PHOTOS} start={i + 1} sizes="(min-width: 48rem) 22rem, 50vw" className="size-s">
              {ph.caption}
            </Figure>
          ))}
        </div>
        <p className="note" style={{ marginTop: "var(--space-s)" }}>
          The Heritage Orchard through the year. Photographs by Somesh Kumar.
        </p>
      </div>

      <div className="rows" data-stop style={{ marginTop: "var(--space-xl)" }}>
        <h3 className="subhead">Places to visit and things to read</h3>
        <ul className="index at-wide" style={{ marginTop: "var(--space-m)" }}>
          {LINKS.map((l) => (
            <li key={l.url} className="stack-xs">
              <p className="text" style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-lead)", lineHeight: 1.2 }}>
                <a href={l.url} target="_blank" rel="noreferrer" data-ext>
                  {l.name}
                </a>
              </p>
              <p className="small">{l.blurb}</p>
              <p className="note">
                {l.kind} · {l.host}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
