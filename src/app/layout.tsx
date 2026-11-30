import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { publicSiteUrl, site, siteUrl } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800" },
    { path: "../../node_modules/@fontsource-variable/manrope/files/manrope-cyrillic-wght-normal.woff2", weight: "200 800" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const condensed = localFont({
  src: "../../node_modules/@fontsource-variable/roboto-condensed/files/roboto-condensed-cyrillic-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-poster",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: site.title, template: "%s | stic1337" },
  description: site.description,
  robots: { index: Boolean(publicSiteUrl), follow: Boolean(publicSiteUrl) },
};

export const viewport: Viewport = {
  themeColor: "#a9250b",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru" className={`${manrope.variable} ${condensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
