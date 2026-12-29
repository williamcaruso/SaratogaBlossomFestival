import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Display, Libre_Caslon_Text, Libre_Franklin } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// All three are under the SIL Open Font License. next/font downloads them at
// build time and serves them from this site: the browser never calls Google.
const caslon = Libre_Caslon_Text({
  variable: "--font-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const caslonDisplay = Libre_Caslon_Display({
  variable: "--font-caslon-display",
  subsets: ["latin"],
  weight: "400",
});

const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
});

/** Colours the phone's status bar to match the page, and lets the header reach under the notch. */
export const viewport: Viewport = {
  themeColor: "#fbf9f4",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  appleWebApp: { title: "Blossom Festival", statusBarStyle: "default" },
  metadataBase: new URL("https://saratogablossomfestival.com"),
  alternates: { canonical: "/" },
  title: "The Saratoga Blossom Festival, 1900 to 1941",
  description:
    "A history of the Saratoga Blossom Festival: its founding in 1900, every festival year by year, the people who ran it, original programs, photographs and film, and the orchards that made the Valley of Heart's Delight.",
  openGraph: {
    title: "The Saratoga Blossom Festival, 1900 to 1941",
    description:
      "The spring festival of Saratoga, California, from the first in 1900 to the last in 1941, with its programs, photographs and films.",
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
      className={`${caslon.variable} ${caslonDisplay.variable} ${franklin.variable} antialiased`}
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
      <body className="min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
