"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Content, Lang } from "@/content";
import { checkSignature, readToken, sampleSecret, sampleToken, subnet } from "@/tools";
import Back from "./Back";
import css from "./toolbox.module.css";

function Token({ t, lang }: { t: Content["toolbox"]["token"]; lang: Lang }) {
  const [token, setToken] = useState(sampleToken);
  const [secret, setSecret] = useState(sampleSecret);
  const [match, setMatch] = useState<{ for: string; ok: boolean | null }>();
  const read = readToken(token);
  const asked = JSON.stringify([token, secret]);

  useEffect(() => {
    let current = true;
    if (secret) checkSignature(token, secret).then((ok) => current && setMatch({ for: asked, ok }));
    return () => {
      current = false;
    };
  }, [token, secret, asked]);

  const verdict = secret && match?.for === asked ? match.ok : undefined;
  const dates = read
    ? (["iat", "nbf", "exp"] as const).flatMap((key) => {
        const value = read.payload[key];
        const date = typeof value === "number" ? new Date(value * 1000) : null;
        return date && !Number.isNaN(date.getTime()) ? [[key, date] as const] : [];
      })
    : [];
  return (
    <section className={`${css.tool} ${css.dark}`} aria-labelledby="token">
      <div>
        <h2 id="token">{t.title}</h2>
        <p>{t.text}</p>
        <label>{t.label}<textarea rows={6} aria-invalid={!read} autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" value={token} onChange={(e) => setToken(e.target.value)} /></label>
        <label>{t.secret}<input autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" value={secret} onChange={(e) => setSecret(e.target.value)} /></label>
      </div>
      <div className={css.result} data-select>
        {/* Always there, so that screen readers announce what changes inside */}
        <div role="status">
          <p className={read && verdict ? css.good : ""}>
            {!read ? t.invalid : verdict === undefined ? t.unchecked : verdict === null ? t.other : verdict ? t.valid : t.wrong}
          </p>
          {read && read.warnings.length > 0 && <ul className={css.warnings}>{read.warnings.map((w) => <li key={w}>{t.warnings[w]}</li>)}</ul>}
        </div>
        {read && (
          <>
            <h3 className="mono">{t.header}</h3>
            <pre tabIndex={0}>{read.headerText}</pre>
            <h3 className="mono">{t.payload}</h3>
            <pre tabIndex={0}>{read.payloadText}</pre>
            <dl>
              {dates.map(([key, date]) => (
                <div key={key}><dt>{t.dates[key]}</dt><dd>{date.toLocaleString(lang, { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC</dd></div>
              ))}
            </dl>
          </>
        )}
      </div>
    </section>
  );
}

function Subnet({ t, lang }: { t: Content["toolbox"]["subnet"]; lang: Lang }) {
  const [input, setInput] = useState("192.168.10.0/24");
  const block = subnet(input);
  return (
    <section className={`${css.tool} ${css.sand}`} aria-labelledby="subnet">
      <div>
        <h2 id="subnet">{t.title}</h2>
        <p>{t.text}</p>
        <label>{t.label}<input aria-invalid={!block} spellCheck={false} autoComplete="off" value={input} onChange={(e) => setInput(e.target.value)} /></label>
      </div>
      <div className={css.result} data-select>
        <div role="status"><p>{block ? `${block.network} – ${block.broadcast ?? block.last}` : t.invalid}</p></div>
        {block && (
          <>
            <dl>
              {(["network", "first", "last", "broadcast", "hosts", "mask", "wildcard"] as const).map((key) => (
                <div key={key}><dt>{t[key]}</dt><dd>{key === "hosts" ? block.hosts.toLocaleString(lang) : (block[key] ?? "–")}</dd></div>
              ))}
            </dl>
            <p className={`mono ${css.bits}`} aria-hidden>
              {[0, 8, 16, 24].map((from) => (
                <span key={from}>
                  {[...block.bits.slice(from, from + 8)].map((bit, i) => <b key={i} className={from + i < block.prefix ? css.on : ""}>{bit}</b>)}
                </span>
              ))}
            </p>
            <p>{t.bits}</p>
          </>
        )}
      </div>
    </section>
  );
}

export default function Toolbox({ t, lang }: { t: Content["toolbox"]; lang: Lang }) {
  const other = lang === "en" ? "fr" : "en";
  return (
    <main className={css.page}>
      <nav>
        <Back href={lang === "fr" ? "/fr" : "/"}>{t.home}</Back>
        <Link href={other === "fr" ? "/fr/toolbox" : "/toolbox"} hrefLang={other} lang={other} aria-label={other === "fr" ? "Français" : "English"}>
          {other.toUpperCase()}
        </Link>
      </nav>
      <h1>{t.title}</h1>
      <p className={css.intro}>{t.intro}</p>
      <Token t={t.token} lang={lang} />
      <Subnet t={t.subnet} lang={lang} />
    </main>
  );
}
