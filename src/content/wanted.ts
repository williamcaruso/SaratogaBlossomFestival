/**
 * The call for records. `HELD` are programs we have scanned in full;
 * `ELSEWHERE` are programs known to survive in a library but not yet here.
 */
export const HELD = [1901, 1902, 1912, 1913];
/** Years whose program we know only because a newspaper printed it. */
export const IN_PAPERS = [1918, 1920, 1923, 1926, 1927, 1929, 1937];
export const ELSEWHERE: Record<number, string> = {};

export const WANTED = {
  title: "Help us find the rest",
  lede: "The festival ran for forty-two springs. We have the programs of four, one of them as a library's scan. Somewhere in attics, albums and library folders are the rest, and we would like this archive to have every one.",
  asks: [
    { title: "Programs", body: "Any year, any condition. A phone photograph of each page is enough to start." },
    { title: "Photographs & film", body: "Snapshots, postcards, home movies. Tell us who is in them if you know." },
    { title: "Names & stories", body: "A grandmother who danced on the Green, an uncle who parked the cars. We will add them to the roll." },
    { title: "Corrections", body: "If we have a date, a name or a caption wrong, please say so." },
  ],
  note: "You keep your originals. We only need a scan or a photograph, and we credit every contributor unless asked not to.",
  subject: "For the Blossom Festival archive",
};
