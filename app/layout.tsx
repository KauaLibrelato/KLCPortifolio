import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteUrl } from "./seo";
import "./globals.css";

const geist = localFont({
  src: "../public/fonts/geist-variable.woff2",
  weight: "100 900",
  variable: "--font-klc-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "KLC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <body id="inicio">{children}</body>
    </html>
  );
}
