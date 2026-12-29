import Link from "next/link";
import { photo } from "@/content/archive";
import { Figure } from "./Figure";

/** The first screen: the name, one sentence, one photograph. */
export function Opening() {
  const view = photo("foothills-1913");
  return (
    <section id="top" className="sheet opening">
      <div className="rows">
        <h1 className="at-wide">
          <span className="caps">
            <b>T</b>he <b>S</b>aratoga
            <br />
            <b>B</b>lossom <b>F</b>estival
          </span>
        </h1>
        <p className="dateline at-wide" style={{ marginTop: "var(--space-s)" }}>
          <span>Saratoga, California</span>
          <span className="figures">1900 to 1941</span>
        </p>
        <Figure
          plate={view}
          sizes="(min-width: 72rem) 48rem, 100vw"
          className="opening-plate"
          preload
        />
        <div className="opening-intro at-note stack-s">
          <p>
            Each spring when its orchards bloomed, the village of Saratoga set a day and asked the
            Bay cities down to see them. This is the record of that festival: its programs,
            photographs and films, and what the newspapers said, year by year.
          </p>
          <ul className="small text stack-xs">
            <li>
              <a href="#origins">How it began, in 1900</a>
            </li>
            <li>
              <a href="#archive">The collection: programs, photographs and films</a>
            </li>
            <li>
              <Link href="/story">The story told aloud, with pictures (about five minutes)</Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
