import type { Roll } from "@/content/types";

/** Committee rolls transcribed from the printed programs. Each opens in place. */
export function RollCall({ rolls }: { rolls: Roll[] }) {
  return (
    <div>
      {rolls.map((r, i) => {
        const count = r.groups.reduce((n, g) => n + g.members.length, 0);
        return (
          <details key={r.id} className="roll" open={i === 0}>
            <summary>
              <span className="subhead">
                <span className="figures">{r.year}</span>. {r.title}
              </span>
              <span className="note">
                {r.note} · {count} names
              </span>
            </summary>
            <div className="roll-groups small">
              {r.groups.map((g) => (
                <div key={g.name}>
                  <p style={{ fontStyle: "italic", color: "var(--color-accent)" }}>{g.name}</p>
                  <p>{g.members.join(" · ")}</p>
                </div>
              ))}
            </div>
            <p className="small text" style={{ paddingBottom: "var(--space-m)" }}>
              <a href={`#program-${r.program}`}>See the printed pages</a>
            </p>
          </details>
        );
      })}
    </div>
  );
}
