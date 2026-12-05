import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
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

const metrikaCounterId = 114811541;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: site.title, template: `%s / ${site.name}` },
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
      <body>
        {children}
        {process.env.NODE_ENV === "production" && (
          <Script id="yandex-metrika" strategy="afterInteractive">
            {`
              (() => {
                if (window.location.origin !== "https://webmarketing63.ru") return;

                window.ym = window.ym || function () {
                  (window.ym.a = window.ym.a || []).push(arguments);
                };
                window.ym.l = Date.now();
                window.ym(${metrikaCounterId}, "init", {
                  ssr: true,
                  accurateTrackBounce: true,
                  trackLinks: true,
                  webvisor: false,
                  referrer: document.referrer,
                  url: window.location.href,
                });

                const tag = document.createElement("script");
                tag.async = true;
                tag.src = "https://mc.yandex.ru/metrika/tag.js?id=${metrikaCounterId}";
                document.head.appendChild(tag);
              })();
            `}
          </Script>
        )}
      </body>
    </html>
  );
}
