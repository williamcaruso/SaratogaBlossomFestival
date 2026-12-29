import Image from "next/image";
import { FILMS, PHOTOS, PROGRAMS } from "@/content/archive";
import { SITE } from "@/content/site";
import { ELSEWHERE, HELD, WANTED } from "@/content/wanted";
import { Figure } from "./Figure";
import { FilmPlayer } from "./FilmPlayer";
import { Zoomable } from "./Lightbox";

const YEARS = Array.from({ length: 42 }, (_, k) => 1900 + k);

/** How large a photograph may run, from the pixels we have. */
function size(w: number) {
  return w >= 2300 ? "l" : w >= 1500 ? "m" : "s";
}
const SIZES = {
  l: "(min-width: 72rem) 68rem, 100vw",
  m: "(min-width: 72rem) 33rem, (min-width: 48rem) 50vw, 100vw",
  s: "(min-width: 72rem) 22rem, (min-width: 48rem) 33vw, 50vw",
};

export function Archive() {
  const missing = YEARS.filter((y) => !HELD.includes(y) && !ELSEWHERE[y]).length;
  const mail = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(WANTED.subject)}`;

  return (
    <section id="archive" className="sheet part">
      <div className="rows">
        <h2 className="head">The collection</h2>
        <p className="lead" style={{ marginTop: "var(--space-s)" }}>
          {PROGRAMS.length === 3 ? "Three" : PROGRAMS.length} printed programs, {PHOTOS.length} photographs and{" "}
          {FILMS.length === 3 ? "three" : FILMS.length} films. Select anything to see it larger. The programs can
          be read page by page.
        </p>
      </div>

      {/* Programs */}
      <div className="rows" style={{ marginTop: "var(--space-l)" }}>
        <h3 className="subhead">Programs</h3>
      </div>
      {PROGRAMS.map((p) => {
        const cover = p.pages[0];
        return (
          <article
            key={p.id}
            id={`program-${p.id}`}
            className="rows program ruled"
            style={{ marginTop: "var(--space-m)", paddingTop: "var(--space-m)" }}
          >
            <p className="at-margin entry-year">
              <time dateTime={String(p.year)}>{p.year}</time>
            </p>
            <figure className="plate" style={{ maxWidth: cover.w > cover.h ? "40rem" : "27rem" }}>
              <Zoomable plates={p.pages} label={`Open the ${p.year} program`} className="w-full">
                <Image src={cover.src} width={cover.w} height={cover.h} alt={cover.alt} sizes="(min-width: 48rem) 40rem, 100vw" />
              </Zoomable>
            </figure>
            <div className="at-note stack-s">
              <div className="stack-xs">
                <h4 className="subhead">The {p.year} program</h4>
                <p className="entry-line small">
                  <span className="caps">{p.ordinal}</span>
                  <br />
                  {p.date}
                  <br />
                  {p.publisher}
                </p>
              </div>
              <p className="small">{p.summary}</p>
              <ul className="small" style={{ borderTop: "1px solid var(--color-rule)" }}>
                {p.highlights.map((h) => (
                  <li key={h} style={{ padding: "var(--space-xs) 0", borderBottom: "1px solid var(--color-rule)" }}>
                    {h}
                  </li>
                ))}
              </ul>
              <div>
                <p className="note">
                  {p.pages.length} pages. Select one to read it.
                </p>
                <div className="program-pages" style={{ marginTop: "var(--space-xs)" }}>
                  {p.pages.map((pg, j) => (
                    <Zoomable key={pg.src} plates={p.pages} start={j} label={`Open page ${j + 1} of the ${p.year} program`}>
                      <Image src={pg.src} width={pg.w} height={pg.h} alt="" sizes="48px" className="h-full w-full object-cover" />
                    </Zoomable>
                  ))}
                </div>
              </div>
            </div>
          </article>
        );
      })}

      {/* The call for records */}
      <div
        id="wanted"
        data-stop
        className="rows ruled-double"
        style={{ marginTop: "var(--space-xl)", paddingTop: "var(--space-l)", scrollMarginTop: "var(--header)" }}
      >
        <div className="stack-s">
          <h3 className="subhead">{WANTED.title}</h3>
          <p>{WANTED.lede}</p>
          <p>
            We hold the programs of 1902, 1912 and 1913. Copies of 1901 and 1918 are catalogued on Calisphere.
            For the other {missing} springs we have none.
          </p>
          <dl className="facts">
            {WANTED.asks.map((a) => (
              <div key={a.title}>
                <dt>{a.title}</dt>
                <dd>{a.body}</dd>
              </div>
            ))}
          </dl>
          {SITE.contactEmail && (
            <p className="text">
              Write to <a href={mail}>{SITE.contactEmail}</a>. The subject line is filled in for you.
            </p>
          )}
          <p className="note">{WANTED.note}</p>
        </div>

        <div className="at-note stack-xs">
          <p className="small" style={{ fontStyle: "italic", color: "var(--color-accent)" }}>
            Programs, 1900–1941
          </p>
          <ul className="year-table">
            {YEARS.map((y) => {
              const held = HELD.includes(y);
              const known = ELSEWHERE[y];
              return (
                <li key={y} data-state={held ? "held" : known ? "known" : "wanted"}>
                  {held ? (
                    <a href={`#program-${y}`}>
                      {y}
                      <span className="sr-only">: in the collection</span>
                    </a>
                  ) : (
                    <span>
                      {y}
                      <span className="sr-only">: {known ? "known in a library, not yet here" : "wanted"}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="note" aria-hidden>
            Filled: in the collection. Outlined: known in a library. Plain: wanted.
          </p>
        </div>
      </div>

      {/* Photographs */}
      <div className="rows" data-stop style={{ marginTop: "var(--space-xl)" }}>
        <h3 className="subhead">Photographs</h3>
        <p className="note" style={{ marginTop: "var(--space-xs)" }}>
          {PHOTOS.length} plates, each shown no larger than the copy we hold allows. The full caption is in the
          viewer.
        </p>
        <div className="plates at-wide" style={{ marginTop: "var(--space-m)" }}>
          {PHOTOS.map((ph, i) => {
            const s = size(ph.w);
            return (
              <Figure key={ph.id} plate={ph} plates={PHOTOS} start={i} sizes={SIZES[s]} className={`size-${s}`}>
                <b>{ph.title}</b>
                <br />
                {ph.date}. {ph.credit}.
              </Figure>
            );
          })}
        </div>
      </div>

      {/* Films */}
      <div id="film" className="rows" style={{ marginTop: "var(--space-xl)", scrollMarginTop: "var(--header)" }}>
        <h3 className="subhead">Films</h3>
      </div>
      {FILMS.map((film, i) => (
        <article
          key={film.id}
          id={`film-${film.id}`}
          data-stop={i > 0 ? "" : undefined}
          className="rows ruled"
          style={{ marginTop: "var(--space-m)", paddingTop: "var(--space-m)", rowGap: "var(--space-s)", scrollMarginTop: "var(--header)" }}
        >
          <div className="at-text-note">
            <FilmPlayer src={film.src} poster={film.poster} title={film.title} />
          </div>
          <div className="stack-xs">
            <h4 className="subhead">{film.title}</h4>
            <p>{film.description}</p>
            <p className="note">
              {film.credit}
              {film.url && (
                <>
                  {" "}
                  <a href={film.url} target="_blank" rel="noreferrer" data-ext>
                    {film.host}
                  </a>
                </>
              )}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
