import type { Metadata } from "next";
import { profile } from "./content";
import "./globals.css";

const name = `${profile.first} ${profile.last}`;
export const metadata: Metadata = {
  title: {
    default: `KLC | ${name}`,
    template: "%s | KLC",
  },
  description: `Portfólio de ${name}, ${profile.role.toLowerCase()}. Projetos e trajetória.`,
  applicationName: "KLC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body id="inicio">{children}</body>
    </html>
  );
}
