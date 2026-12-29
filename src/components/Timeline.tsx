import { photo, program } from "@/content/archive";
import { SITE } from "@/content/site";
import { AFTER, ERAS, FESTIVALS } from "@/content/timeline";
import type { Festival } from "@/content/types";
import { Figure } from "./Figure";
import { SourceList } from "./SourceList";
import { YearStrip } from "./YearStrip";

export function Timeline() {
  const first = FESTIVALS[0].year;
  const last = FESTIVALS[FESTIVALS.length - 1].year;
  const held = FESTIVALS.filter((f) => f.status === "held").length;
  const marks = FESTIVALS.map((f) => ({ year: f.year, held: f.status === "held" }));

  return (
    <section id="timeline" className="sheet part" style={{ paddingBottom: 0 }}>
      <div className="rows">
        <h2 className="head">
          Year by year, <span className="figures">{first} to {last}</span>
        </h2>
        <p className="lead" style={{ marginTop: "var(--space-s)" }}>
          One entry for each spring. Where the record is rich the entry runs long; where it is
          thin it says so.
        </p>
        <p className="small text" style={{ marginTop: "var(--space-s)" }}>
          {FESTIVALS.length} springs, {held} festivals held. If you hold a program, a clipping or a
          family photograph from any of them,{" "}
          {SITE.contactEmail ? <a href="#wanted">it belongs here</a> : "it belongs here"}.
        </p>
        <nav aria-label="Periods of the festival" className="small text" style={{ marginTop: "var(--space-m)" }}>
          <ul className="facts" style={{ display: "block" }}>
            {ERAS.map((e) => (
              <li key={e.id} style={{ padding: "var(--space-xs) 0", borderBottom: "1px solid var(--color-rule)" }}>
                <a href={`#era-${e.id}`}>
                  <span className="figures">
                    {e.from}–{e.to}
                  </span>
                  . {e.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <YearStrip marks={marks} />

      {ERAS.map((era) => (
        <div key={era.id} className="rows" style={{ rowGap: 0 }}>
          <header id={`era-${era.id}`} className="rows era">
            <p className="at-margin small figures" style={{ color: "var(--color-accent)", paddingTop: "0.45rem" }}>
              {era.from}–{era.to}
            </p>
            <div className="stack-xs" style={{ paddingBottom: "var(--space-m)" }}>
              <h3 className="head">{era.title}</h3>
              <p style={{ color: "var(--color-ink-soft)" }}>{era.blurb}</p>
            </div>
          </header>
          <ol className="rows">
            {FESTIVALS.filter((f) => f.year >= era.from && f.year <= era.to).map((f) => (
              <Entry key={f.year} f={f} />
            ))}
          </ol>
        </div>
      ))}

      <div className="rows ruled-double" data-stop style={{ marginTop: "var(--space-l)", paddingBlock: "var(--space-xl)" }}>
        <h3 className="subhead">Afterwards</h3>
        <dl className="facts" style={{ marginTop: "var(--space-s)" }}>
          {AFTER.map((a) => (
            <div key={a.year}>
              <dt className="figures" style={{ fontStyle: "normal", color: "var(--color-accent)" }}>
                {a.year}
              </dt>
              <dd>{a.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** A year with little on record is set small, as a line or two. */
function isThin(f: Festival) {
  const words = (f.body ?? []).join(" ").length;
  return f.status === "undocumented" || (!f.photo && !f.program && !f.facts?.length && !f.people?.length && words < 330);
}

function Entry({ f }: { f: Festival }) {
  const took = f.status === "held";
  const thin = isThin(f);
  const ph = f.photo ? photo(f.photo) : null;
  const more = (f.photos ?? []).map(photo);
  const set = ph ? [ph, ...more] : more;
  const pr = f.program ? program(f.program) : null;
  const line = [f.status === "not-held" && "Not held", f.status === "undocumented" && "No record", f.date].filter(Boolean).join(", ");

  return (
    <li id={`y${f.year}`} className={`rows entry ${thin ? "thin" : ""}`}>
      <p className="at-margin entry-year" aria-hidden={!!f.title}>
        <time dateTime={String(f.year)}>{f.year}</time>
      </p>

      <div className="stack-xs">
        {(f.ordinal || line) && (
          <p className="entry-line">
            {f.ordinal && <span className="caps">{f.ordinal}</span>}
            {f.ordinal && line && <span aria-hidden> · </span>}
            {line}
          </p>
        )}
        {thin ? (
          <p className={took ? undefined : "small"} style={took ? undefined : { color: "var(--color-ink-soft)" }}>
            {f.title && (
              <b style={{ fontWeight: 400, fontFamily: "var(--font-display)", fontSize: "1.1em" }}>
                <span className="sr-only">{f.year}: </span>
                {f.title}
                {/[.?!”]$/.test(f.title) ? " " : ". "}
              </b>
            )}
            {f.body?.join(" ")}
          </p>
        ) : (
          <>
            {f.title && (
              <h4>
                <span className="sr-only">{f.year}: </span>
                {f.title}
              </h4>
            )}
            <div className="text">
              {f.body?.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </>
        )}

        {((f.facts?.length ?? 0) > 0 || (f.people?.length ?? 0) > 0) && (
          <dl className="facts" style={{ marginTop: "var(--space-s)" }}>
            {f.facts?.map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd>{x.value}</dd>
              </div>
            ))}
            {f.people?.map((p) => (
              <div key={p.role}>
                <dt>{p.role}</dt>
                <dd>{p.names}</dd>
              </div>
            ))}
          </dl>
        )}

        {(pr || f.film) && (
          <p className="small text" style={{ marginTop: "var(--space-s)" }}>
            {pr && <a href={`#program-${pr.id}`}>Read the {pr.year} program</a>}
            {pr && f.film && " · "}
            {f.film && <a href={`#film-${f.year}`}>Watch the film</a>}
          </p>
        )}
      </div>

      {f.sources && f.sources.length > 0 && (
        <p className="note at-note">
          <i>{f.sources.length > 1 ? "Sources." : "Source."}</i> <SourceList sources={f.sources} />
        </p>
      )}

      {set.length > 0 && (
        <div className={`entry-plates at-text-note ${more.length > 2 ? "many" : ""}`}>
          {set.map((m, k) => {
            const lead = k === 0 || m.w / m.h > 2.5;
            return (
              <Figure
                key={m.src}
                plate={m}
                plates={set}
                start={k}
                sizes={lead ? "(min-width: 72rem) 60rem, 100vw" : "(min-width: 48rem) 20rem, 50vw"}
                className={lead ? "lead-plate" : undefined}
              >
                {lead ? (
                  <>
                    {m.caption} <span>{m.credit}.</span>
                  </>
                ) : (
                  (m as { title?: string }).title ?? m.caption
                )}
              </Figure>
            );
          })}
        </div>
      )}
    </li>
  );
}
