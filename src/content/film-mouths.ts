/** How a mouth can stand: how far open, how wide, how round, and how much the teeth show (0 to 1). */
export type Mouth = { open: number; wide: number; round: number; teeth: number };
export const SHUT: Mouth = { open: 0, wide: 0, round: 0, teeth: 0 };
/** Mouth shapes, by the letters in film-lips.json. */
export const MOUTHS: Record<string, Mouth> = {
  x: SHUT, m: { open: 0, wide: -0.15, round: 0, teeth: 0 }, a: { open: 0.92, wide: 0.1, round: 0, teeth: 0.5 }, e: { open: 0.46, wide: 0.6, round: 0, teeth: 0.8 },
  o: { open: 0.62, wide: -0.3, round: 1, teeth: 0 }, f: { open: 0.16, wide: 0.1, round: 0, teeth: 1 }, l: { open: 0.36, wide: 0.2, round: 0, teeth: 0.7 }, s: { open: 0.24, wide: 0.25, round: 0, teeth: 0.9 },
};
