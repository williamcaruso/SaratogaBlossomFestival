export type Source = {
  label: string;
  url?: string;
  /** Key in content/scans.ts: our own copy of the page, in case the link dies. */
  scan?: string;
};

export type Festival = {
  year: number;
  /**
   * held         – we have evidence the festival took place
   * not-held     – we have evidence it was skipped or cancelled
   * undocumented – no record found yet either way
   */
  status: "held" | "not-held" | "undocumented";
  /** e.g. "Third Annual" */
  ordinal?: string;
  /** e.g. "Tuesday, April 8" */
  date?: string;
  title?: string;
  body?: string[];
  facts?: { label: string; value: string }[];
  /** Who ran it that year. */
  people?: { role: string; names: string }[];
  /** id of a photo in content/archive.ts */
  photo?: string;
  /** More photos for the same year, shown beside the first. */
  photos?: string[];
  /** id of a program in content/archive.ts */
  program?: string;
  /** Show a link to the film in the archive. */
  film?: boolean;
  sources?: Source[];
};

export type Era = {
  id: string;
  from: number;
  to: number;
  title: string;
  blurb: string;
};

export type Person = {
  name: string;
  role: string;
  years: string;
  bio: string;
  /** A genuine likeness only: a photograph of the person, with its source. */
  portrait?: { src: string; w: number; h: number; alt: string; caption: string; credit: string };
  featured?: boolean;
  sources?: Source[];
};

export type Roll = {
  id: string;
  year: number;
  title: string;
  note: string;
  program: string;
  groups: { name: string; members: string[] }[];
};
