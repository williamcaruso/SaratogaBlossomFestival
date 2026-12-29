import type { Metadata } from "next";
import { Valley3D } from "@/components/Valley3D";

export const metadata: Metadata = {
  title: "The valley in 3D: Saratoga through time",
  description:
    "Turn back the years on a 3D model of Saratoga, California: oaks, wheat, blossoming orchards, and the houses that replaced them.",
  alternates: { canonical: "/orchards/valley" },
};

const link = "text-blossom-ink underline underline-offset-2";

export default function ValleyPage() {
  return (
    <>
      <h1 className="display text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.04]">The valley through time</h1>
      <p className="mb-8 mt-4 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft">
        Drag sideways to turn the land, or pinch to move closer. Choose a name to go there. Press play, or slide through the years, to watch the orchards come and go.
      </p>
      <Valley3D />
      <details className="mt-12 max-w-2xl text-[0.95rem] leading-snug text-ink-soft">
        <summary className="label cursor-pointer text-ink hover:text-blossom-ink">What is real here, and what is guessed</summary>
        <p className="mt-3">
          <strong className="font-medium text-ink">The hills</strong> are measured, from U.S. Geological Survey elevation data, and drawn 1.4
          times taller than life so they show from above. Creeks and roads lie where they do today. Only the older
          main roads are shown early on, and their dates are approximate.
        </p>
        <p className="mt-3">
          <strong className="font-medium text-ink">The orchards</strong> are read by computer from the government survey maps of 1953, 1961, 1968
          and 1973. Each tree stands for about a dozen. When each was planted is estimated from the dated
          orchards in our registry. All of them are shown in blossom, whatever they grew.
        </p>
        <p className="mt-3">
          <strong className="font-medium text-ink">The houses</strong> are today&rsquo;s outlines from the County of Santa Clara. Each appears by the first survey
          that marks a house or a built-up area on its spot, and the exact year between surveys is a guess. A house rebuilt since
          then is shown in its present shape. Older houses that have since gone are drawn as plain cottages. Those from the surveys of 1895 and 1940 are
          shown only where a later survey also marks a house, so the early years show fewer houses than there were. A computer found the marks, and it makes some mistakes.
        </p>
        <p className="mt-3">
          <strong className="font-medium text-ink">The oaks and woods</strong> follow the woods of the 1953 survey. The oaks on the valley floor, the grain
          fields and the garden trees are placed by guess. The logging of the redwoods is not shown.
        </p>
        <p className="mt-3">
          Early history from{" "}
          <a className={link} href="https://baynature.org/article/wild-gardens/">Bay Nature</a>, the{" "}
          <a className={link} href="https://saratogahistory.com/History/called_saratoga.htm">Saratoga Historical Foundation</a> and Wikipedia on{" "}
          <a className={link} href="https://en.wikipedia.org/wiki/Saratoga,_California">Saratoga</a> and{" "}
          <a className={link} href="https://en.wikipedia.org/wiki/Rancho_Quito">Rancho Quito</a>. Sources differ by a year or two on the mill and the
          toll road.
        </p>
      </details>
    </>
  );
}
