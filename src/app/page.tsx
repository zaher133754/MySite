import type { Metadata } from "next";
import { Poster } from "@/components/poster";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    title: site.title,
    description: site.description,
    siteName: "stic1337",
    images: [{
      url: "/images/share.jpg",
      width: 1200,
      height: 630,
      alt: "Создание и продвижение сайтов — stic1337",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/share.jpg"],
  },
};

const personId = new URL("/#specialist", siteUrl).href;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.telegram.handle,
      jobTitle: "Веб-разработчик и SEO-специалист",
      url: siteUrl.href,
      sameAs: [site.telegram.url],
      telephone: site.phone.number,
    },
    {
      "@type": "Service",
      name: "Создание сайтов",
      serviceType: "Веб-разработка",
      provider: { "@id": personId },
    },
    {
      "@type": "Service",
      name: "Продвижение сайтов",
      description: "Продвижение бизнеса в поиске, на картах и в социальных сетях.",
      serviceType: "SEO и продвижение бизнеса",
      provider: { "@id": personId },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Poster />
    </>
  );
}
