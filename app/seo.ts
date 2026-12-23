import type { Metadata } from "next";
import { contacts, profile } from "./content";

export const siteUrl = "https://klc-dev.klcdevv.workers.dev/";
export const fullName = `${profile.first} ${profile.last}`;
export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: fullName,
  jobTitle: profile.role,
  url: siteUrl,
  sameAs: Object.values(contacts),
};

export function pageMetadata(path: string, title: string, description: string, en: boolean): Metadata {
  const ptUrl = new URL(path, siteUrl).href;
  const enUrl = new URL("/en" + path.replace("/projetos/", "/projects/"), siteUrl).href;
  const url = en ? enUrl : ptUrl;
  const image = {
    url: new URL(en ? "klc-social-en.png" : "klc-social.png", siteUrl).href,
    width: 1200,
    height: 630,
    alt: en ? `${fullName}, software engineer. KLC and Bit.` : `${fullName}, ${profile.role}. Personagem KLC e Bit.`,
  };
  return {
    title,
    description,
    alternates: { canonical: url, languages: { "pt-BR": ptUrl, en: enUrl, "x-default": ptUrl } },
    openGraph: {
      title, description, url,
      type: "website",
      siteName: "KLC",
      locale: en ? "en_US" : "pt_BR",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
