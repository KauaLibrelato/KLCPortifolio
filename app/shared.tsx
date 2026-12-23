import Image from "next/image";
import Link from "next/link";
import { contacts, profile } from "./content";
import { paths } from "./paths";
import Navigation from "./navigation";
import s from "./page.module.css";

export function Logo({ en }: { en: boolean }) {
  return (
    <Link className={s.logo} href={paths(en).home + "#inicio"} prefetch={false} aria-label={en ? "KLC, home" : "KLC, início"}>
      <Image src="/brand/logos/k-principal-escuro.svg" alt="" width={76} height={76} />
    </Link>
  );
}

export function Header({ en, slug }: { en: boolean; slug?: string }) {
  return (
    <header className={s.header}>
      <div className={s.wrap}>
        <a className={s.skip} href="#conteudo">{en ? "Skip to content" : "Pular para o conteúdo"}</a>
        <Logo en={en} />
        <Navigation en={en} slug={slug} />
      </div>
    </header>
  );
}

export { default as Bit } from "./bit";

export const icons = {
  GitHub: <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.11.79-.25.79-.56v-2.16c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.04 1.77 2.71 1.26 3.38.96.1-.75.4-1.26.73-1.55-2.57-.29-5.28-1.29-5.28-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.51-1.47.11-3.07 0 0 .98-.31 3.19 1.19a11.1 11.1 0 0 1 5.81 0c2.21-1.5 3.18-1.19 3.18-1.19.63 1.6.24 2.78.12 3.07a4.5 4.5 0 0 1 1.19 3.11c0 4.45-2.71 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.19c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z" />,
  LinkedIn: <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.3 8.2v10.5h3.3V9.2ZM6 4a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 6 4Zm3.8 5.2v10.5h3.3v-5.2c0-1.4.25-2.7 2-2.7 1.7 0 1.73 1.56 1.73 2.8v5.1h3.3v-5.76c0-2.84-.61-5.02-3.94-5.02-1.6 0-2.66.87-3.1 1.7H13V9.2Z" />,
  Instagram: <>
    <g fill="none" stroke="currentColor" strokeWidth="2.1">
      <rect x="2" y="2" width="20" height="20" rx="5.8" />
      <circle cx="12" cy="12" r="4.7" />
    </g>
    <circle cx="18" cy="6" r="1.35" />
  </>,
  X: <path fillRule="evenodd" d="M1 2h6.8l5.6 7.5L20 2h2.3l-7.8 8.9L23 22h-6.8l-6.1-8.1L3 22H.7l8.3-9.5ZM4.5 3.7l12.6 16.6h2.4L6.9 3.7Z" />,
};

// Na home, o id "contato" fica no convite final, logo acima do rodapé.
export function Footer({ en = false, home = false }: { en?: boolean; home?: boolean }) {
  return (
    <footer id={home ? undefined : "contato"} className={s.wrap + " " + s.contact}>
      <div className={s.signature}><Logo en={en} /><Link href={paths(en).links} prefetch={false}>{profile.handle}</Link></div>
      <nav aria-label={en ? "Contact" : "Contato"}>
        {(Object.keys(contacts) as Array<keyof typeof contacts>).map(name => (
          <a key={name} href={contacts[name]} target="_blank" rel="noopener" aria-label={name} title={name}>
            <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
              {icons[name]}
            </svg>
          </a>
        ))}
      </nav>
    </footer>
  );
}
