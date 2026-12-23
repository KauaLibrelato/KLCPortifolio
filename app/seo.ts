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

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, siteUrl).href;
  const image = {
    url: new URL("klc-social.png", siteUrl).href,
    width: 1200,
    height: 630,
    alt: `${fullName}, ${profile.role}. Personagem KLC e Bit.`,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url,
      type: "website",
      siteName: "KLC",
      locale: "pt_BR",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
