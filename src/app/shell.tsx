import type { Metadata } from "next";
import Below from "@/components/Below";
import Header from "@/components/Header";
import Toolbox from "@/components/Toolbox";
import Trace from "@/components/Trace";
import { content, type Lang } from "@/content";
import { clash } from "@/fonts";
import "./globals.css";

const site = "https://kabsimontassar.github.io/Montassar/";

export function metadataFor(lang: Lang, page: "" | "toolbox/" = ""): Metadata {
  const { meta, toolbox } = content[lang];
  const { title, description } = page ? { title: `${toolbox.title} | Kebsi Montassar`, description: toolbox.intro } : meta;
  const urls = { en: site + page, fr: `${site}fr/${page}` };
  const url = urls[lang];
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: { canonical: url, languages: urls },
    openGraph: { title, description, url, type: "website", locale: lang, images: `${site}og.png` },
    twitter: { card: "summary_large_image" },
  };
}

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={clash.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} t={content[lang].nav} />
      <main id="top" tabIndex={-1} style={{ outline: "none" }}>
        <Trace t={content[lang]} />
        <Below t={content[lang]} lang={lang} />
      </main>
    </>
  );
}

export function ToolboxPage({ lang }: { lang: Lang }) {
  return <Toolbox t={content[lang].toolbox} lang={lang} />;
}
