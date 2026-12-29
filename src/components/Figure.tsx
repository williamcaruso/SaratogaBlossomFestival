import Image from "next/image";
import type { ReactNode } from "react";
import { Zoomable, type Plate } from "./Lightbox";

/**
 * A photograph or document with its label. It opens larger when selected and
 * is never shown wider than its own pixels allow.
 */
export function Figure({
  plate,
  plates,
  start = 0,
  sizes,
  className,
  preload,
  children,
}: {
  plate: Plate;
  /** The set to page through in the viewer. Defaults to this plate alone. */
  plates?: Plate[];
  start?: number;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** The label. Defaults to the plate's caption and credit. */
  children?: ReactNode;
}) {
  return (
    <figure className={`plate ${className ?? ""}`} style={{ maxWidth: plate.w }}>
      <Zoomable plates={plates ?? [plate]} start={start} className="w-full">
        <Image src={plate.src} width={plate.w} height={plate.h} alt={plate.alt} sizes={sizes} preload={preload} />
      </Zoomable>
      <figcaption>
        {children ?? (
          <>
            {plate.caption} {plate.credit && <span>{plate.credit}.</span>}
          </>
        )}
      </figcaption>
    </figure>
  );
}
