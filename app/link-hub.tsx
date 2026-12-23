import Image from "next/image";
import Link from "next/link";
import { contacts, profile } from "./content";
import { englishProfile } from "./english";
import { paths } from "./paths";
import { fullName, pageMetadata } from "./seo";
import { Bit, icons, Logo } from "./shared";
import s from "./hub.module.css";

export function hubMetadata(en: boolean) {
  return pageMetadata("/links/", `${fullName} · Links | KLC`,
    en ? "My portfolio, projects and social profiles." : "Meu portfólio, projetos e redes sociais.", en);
}

export default function LinkHub({ en }: { en: boolean }) {
  const route = paths(en);
  return (
    <main className={s.hub}>
      <div className={s.column}>
        <div className={s.bar}>
          <Logo en={en} />
          <Link href={paths(!en).links} prefetch={false} hrefLang={en ? "pt-BR" : "en"}
            aria-label={en ? "Mudar para português" : "Switch to English"}>{en ? "PT" : "EN"}</Link>
        </div>
        <div className={s.avatar}>
          <Image src="/brand/character/cabeca-480.webp" alt="" width={480} height={480} preload />
          <Bit />
        </div>
        <h1>{fullName}</h1>
        <p>{en ? englishProfile.role : profile.role}</p>
        <nav aria-label={en ? "Portfolio and social profiles" : "Portfólio e redes sociais"}>
          <Link href={route.home} prefetch={false}>
            <Image src="/brand/logos/k-principal-escuro.svg" alt="" width={30} height={30} />
            {en ? "Portfolio" : "Portfólio"}<span aria-hidden="true">→</span>
          </Link>
          <Link href={route.home + "#projetos"} prefetch={false}>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18"/>
            </svg>
            {en ? "Projects" : "Projetos"}<span aria-hidden="true">→</span>
          </Link>
          {(Object.keys(contacts) as Array<keyof typeof contacts>).map(name => (
            <a key={name} href={contacts[name]}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">{icons[name]}</svg>
              {name}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <small>{profile.handle}</small>
      </div>
    </main>
  );
}
