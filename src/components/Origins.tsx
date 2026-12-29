import { photo, program } from "@/content/archive";
import { DAY_1902, ORIGIN, STATS } from "@/content/origins";
import { Figure } from "./Figure";
import { SourceList } from "./SourceList";

export function Origins() {
  const birdseye = photo("birdseye");
  const pages = program("1902").pages;
  const inside = pages[1];

  return (
    <section id="origins" className="sheet part">
      <article className="rows">
        <h2 className="head">{ORIGIN.title}</h2>
        <p className="lead" style={{ marginTop: "var(--space-s)" }}>
          {ORIGIN.lede}
        </p>

        <div className="text" style={{ marginTop: "var(--space-m)" }}>
          {ORIGIN.story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <p className="note at-note" style={{ marginTop: "var(--space-m)" }}>
          <i>Sources.</i> <SourceList sources={ORIGIN.sources} />
        </p>

        <Figure
          plate={birdseye}
          sizes="(min-width: 72rem) 60rem, 100vw"
          className="at-text-note"
        />

        <blockquote style={{ marginTop: "var(--space-l)" }}>
          <p className="lead" style={{ color: "var(--color-ink)" }}>
            “{ORIGIN.quote.text}”
          </p>
          <footer className="note" style={{ marginTop: "var(--space-xs)" }}>
            <cite style={{ fontStyle: "normal" }}>{ORIGIN.quote.cite}</cite>
          </footer>
        </blockquote>

        <dl className="facts" style={{ marginTop: "var(--space-l)" }}>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd className="figures">
                {s.prefix}
                {s.format === false ? s.value : s.value.toLocaleString("en-US")}
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </article>

      <article id="day-1902" className="rows" data-stop style={{ marginTop: "var(--space-xl)" }}>
        <h3 className="subhead">One festival day, from its program</h3>
        <p style={{ marginTop: "var(--space-s)" }}>{DAY_1902.intro}</p>

        <div className="programme" style={{ marginTop: "var(--space-m)" }}>
          <h3>
            <span className="caps">
              <b>O</b>rder of the <b>D</b>ay
            </span>
          </h3>
          <p className="sub">
            Third Annual Blossom Festival, <time dateTime="1902-04-08">Tuesday, April 8, 1902</time>
          </p>
          <ol>
            {DAY_1902.steps.map((s) => (
              <li key={s.time}>
                <span className="time figures">{s.time}</span>
                <div>
                  <p>{s.what}</p>
                  {s.detail && <p className="small" style={{ color: "var(--color-ink-soft)" }}>{s.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Figure
          plate={inside}
          plates={pages}
          start={1}
          sizes="(min-width: 72rem) 17rem, 100vw"
          className="at-note"
        >
          The printed original: the inside of the 1902 program, with the same order of the day
          among the merchants&rsquo; advertisements. <a href="#program-1902">See the whole program</a>.
        </Figure>
      </article>
    </section>
  );
}
