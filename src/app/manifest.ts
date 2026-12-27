import type { MetadataRoute } from "next";

/** Name, colours and icon used when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Saratoga Blossom Festival",
    short_name: "Blossom Festival",
    description: "A virtual museum of the Saratoga Blossom Festival, 1900 to 1941.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f1e6",
    theme_color: "#f7f1e6",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
