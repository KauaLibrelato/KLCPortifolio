import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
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

export default function Document({ children, en = false }: { children: React.ReactNode; en?: boolean }) {
  return (
    <html lang={en ? "en" : "pt-BR"} className={geist.variable} data-scroll-behavior="smooth">
      <body id="inicio">
        {children}
        {process.env.NODE_ENV === "production" && (
          <Script
            type="module"
            crossOrigin="anonymous"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: "1138f0bf8eec4f0ab85a4ca6ca63d67e" })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
