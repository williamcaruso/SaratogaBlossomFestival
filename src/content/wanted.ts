/**
 * The call for records. `HELD` are programs we have scanned in full;
 * `ELSEWHERE` are programs known to survive in a library but not yet here.
 */
export const HELD = [1902, 1912, 1913];
export const ELSEWHERE: Record<number, string> = {
  1901: "A copy is catalogued on Calisphere",
  1918: "A copy is catalogued on Calisphere",
};

export const WANTED = {
  title: "Help us find the other thirty-nine",
  lede: "The festival printed a program every spring for forty-two years. We hold three. Somewhere in attics, albums and library folders are the rest, and we would like this archive to have every one.",
  asks: [
    { title: "Programs", body: "Any year, any condition. A phone photograph of each page is enough to start." },
    { title: "Photographs & film", body: "Snapshots, postcards, home movies. Tell us who is in them if you know." },
    { title: "Names & stories", body: "A grandmother who danced on the Green, an uncle who parked the cars. We will add them to the roll." },
    { title: "Corrections", body: "If we have a date, a name or a caption wrong, please say so." },
  ],
  note: "You keep your originals. We only need a scan or a photograph, and we credit every contributor unless asked not to.",
  subject: "For the Blossom Festival archive",
};
