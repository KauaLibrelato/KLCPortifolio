"use client";

import s from "./page.module.css";

type Props = { en: boolean; href: string; preserveHash?: boolean };

export default function LanguageSwitch({ en, href, preserveHash }: Props) {
  const label = en ? "Switch to Brazilian Portuguese" : "Mudar para inglês";
  return (
    <a className={s.language} href={href} hrefLang={en ? "pt-BR" : "en"}
      title={label} aria-label={label}
      onClick={event => {
        if (preserveHash) event.currentTarget.hash = location.hash;
      }}>
      <svg aria-hidden="true" width="26" height="18" viewBox="0 0 39 27">
        {en ? (
          <>
            <path fill="#009c3b" d="M0 0h39v27H0z" />
            <path fill="#ffdf00" d="M3 13.5 19.5 3 36 13.5 19.5 24Z" />
            <circle cx="19.5" cy="13.5" r="6.6" fill="#002776" />
            <path stroke="white" strokeWidth="1.4" fill="none" d="M13.5 10.9Q20 10.8 25.6 15.9" />
          </>
        ) : (
          <>
            <path fill="#fff" d="M0 0h39v27H0z" />
            <path stroke="#bf243b" strokeWidth="2.08" d="M0 1h39M0 5.17h39M0 9.33h39M0 13.5h39M0 17.67h39M0 21.83h39M0 26h39" />
            <path fill="#274589" d="M0 0h17v14.55H0z" />
            <path stroke="white" strokeWidth="1.5" strokeDasharray="1.5 2" d="M.8 2h16M2.55 4.6h13M.8 7.2h16M2.55 9.8h13M.8 12.4h16" />
          </>
        )}
      </svg>
    </a>
  );
}
