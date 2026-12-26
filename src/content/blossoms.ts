import type { Species } from "@/components/Blossom";

/**
 * The orchard trees of the Saratoga foothills, in the order they bloom.
 *
 * `window` is the typical bloom period on a 1 Feb → 30 Apr scale (0–1).
 * Bloom shifts by weeks from year to year with winter chill and spring
 * weather, which is exactly why the festival's date moved every year.
 */
export type BlossomEntry = {
  species: Species;
  name: string;
  latin: string;
  when: string;
  window: [number, number];
  color: string;
  tint: string;
  note: string;
};

export const BLOSSOMS: BlossomEntry[] = [
  {
    species: "almond",
    name: "Almond",
    latin: "Prunus dulcis",
    when: "February",
    window: [0.02, 0.36],
    color: "Blush white with a rose throat",
    tint: "#f6e4e3",
    note: "The first to open, often while winter rain is still falling. Its early bloom makes it a gamble against frost, and a promise that the rest of the valley is about to follow.",
  },
  {
    species: "apricot",
    name: "Apricot",
    latin: "Prunus armeniaca",
    when: "Late February – mid March",
    window: [0.24, 0.5],
    color: "White petals over a deep red calyx",
    tint: "#f4e6dc",
    note: "Flowers sit singly along bare, reddish wood, so a whole tree reads faintly pink from a distance. The Blenheim apricot was the valley's signature summer fruit, halved and dried in the sun.",
  },
  {
    species: "peach",
    name: "Peach",
    latin: "Prunus persica",
    when: "March",
    window: [0.33, 0.62],
    color: "Clear, saturated pink",
    tint: "#f7e0e4",
    note: "The one unmistakable color in the patchwork. Seen from the hills, the peach blocks were the rosy squares among miles of white.",
  },
  {
    species: "prune",
    name: "French prune",
    latin: "Prunus domestica",
    when: "Mid March – early April",
    window: [0.46, 0.72],
    color: "Pure white with new green leaf",
    tint: "#dcebe8",
    note: "The bloom the festival was really about. Prune orchards carpeted the valley floor, and when they opened together the whole plain turned white. The programs call the children who paraded in 1913 “the knights and maids of the Prune Blossoms.”",
  },
  {
    species: "cherry",
    name: "Cherry",
    latin: "Prunus avium",
    when: "Mid March – early April",
    window: [0.48, 0.76],
    color: "White, in hanging clusters",
    tint: "#e4ebdc",
    note: "Blossoms hang in bunches on long green stalks, each petal lightly notched at the tip. Cherries were the valley's first fresh fruit to market each year.",
  },
  {
    species: "pear",
    name: "Pear",
    latin: "Pyrus communis",
    when: "Late March – mid April",
    window: [0.58, 0.86],
    color: "White with dark wine-red anthers",
    tint: "#e6e9df",
    note: "Last of the great blooms, carried in tight round clusters with the leaves. Look closely and the dark anthers give each flower a freckled center.",
  },
];
