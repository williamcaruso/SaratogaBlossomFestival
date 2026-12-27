import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

/** Colours the phone's status bar to match the page, and lets the header reach under the notch. */
export const viewport: Viewport = {
  themeColor: "#f7f1e6",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  appleWebApp: { title: "Blossom Festival", statusBarStyle: "default" },
  metadataBase: new URL("https://saratogablossomfestival.com"),
  alternates: { canonical: "/" },
  title: "The Saratoga Blossom Festival: A Virtual Museum",
  description:
    "A free virtual museum of the Saratoga Blossom Festival: its founding in 1900, every festival year by year, the people who ran it, original programs, photographs and film, and the orchards that made the Valley of Heart's Delight.",
  openGraph: {
    title: "The Saratoga Blossom Festival: A Virtual Museum",
    description:
      "Walk through four decades of blossom time in Saratoga, California, from the first festival in 1900 to the orchards that still bloom today.",
    images: ["/archive/photos/poster.jpg"],
    type: "website",
    url: "/",
    siteName: "The Saratoga Blossom Festival",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${newsreader.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        {/*
          Scroll-reveal hides content until it scrolls into view. Only do that
          once we know scripts run, and undo it if the page never hydrates, so
          the museum is always readable.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(localStorage.getItem('museum-still')==='1')document.documentElement.classList.add('still')}catch(e){}setTimeout(function(){if(!window.__museumReady)document.documentElement.classList.remove('js')},4000);",
          }}
        />
      </head>
      <body className="grain min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
