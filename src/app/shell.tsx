import type { Metadata } from "next";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import Providers from "@/components/Providers";
import { content, type Lang } from "@/content";
import { clash, priestacy } from "@/fonts";
import "./globals.css";

const site = "https://kabsimontassar.github.io/Montassar/";

export function metadataFor(lang: Lang): Metadata {
  const { title, description } = content[lang].meta;
  const url = lang === "en" ? site : `${site}fr/`;
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: { canonical: url, languages: { en: site, fr: `${site}fr/` } },
    openGraph: { title, description, url, type: "website", locale: lang, images: `${site}og.png` },
    twitter: { card: "summary_large_image" },
  };
}

export default function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${clash.variable} ${priestacy.variable}`}>
      <body>
        <Providers>
          <Header lang={lang} />
          {children}
          <Cursor />
        </Providers>
      </body>
    </html>
  );
}
