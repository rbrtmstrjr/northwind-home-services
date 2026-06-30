// Verified Unsplash images (each URL confirmed HTTP 200). Unsplash License:
// free for commercial use, no attribution required. Append sizing params via img().
const U = "https://images.unsplash.com/photo-";

export const img = (id: string, w = 1600, q = 75) =>
  `${U}${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  heroHome: "1600210492493-0946911123ea", // modern cozy interior
  homeWarm: "1618220179428-22790b461013",
  homeNight: "1583847268964-b28dc8f51f92",
  homeBright: "1564078516393-cf04bd966897",
  homeDetail: "1616486338812-3dadae4b4ace",
  hvac: "1601659404194-97d2daca8383",
  hvacUnit: "1603335730747-ca17baa3aac2",
  hvacTech: "1546079406-046e141edf3d",
  plumbing: "1542013936693-884638332954",
  plumbingPipe: "1620653713380-7a34b773fef8",
  plumbingWork: "1517646287270-a5a9ca602e5c",
  electrical: "1621905251189-08b45d6a269e",
  electricalPanel: "1597502310092-31cdaa35b46d",
  electricalTech: "1544724569-5f546fd6f2b5",
} as const;
