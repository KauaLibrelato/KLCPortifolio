// Roda depois do `next build`: cria a 404 em inglês e grava a política de segurança em cada página.
// Os scripts embutidos mudam a cada build, então a página libera só os dela, pelo hash.
import { createHash } from "node:crypto";
import { copyFileSync, globSync, readFileSync, writeFileSync } from "node:fs";

copyFileSync("out/en/404/index.html", "out/en/404.html");

const charset = '<meta charSet="utf-8"/>';
for (const file of globSync("out/**/*.html")) {
  const html = readFileSync(file, "utf8");
  if (!html.includes(charset)) throw new Error("Página sem charset: " + file);
  const hashes = [...html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attributes]) => !attributes.includes("application/ld+json"))
    .map(([, , code]) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  const policy = [
    "default-src 'none'",
    `script-src 'self' https://static.cloudflareinsights.com ${[...new Set(hashes)].join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  writeFileSync(file, html.replace(charset, () => `${charset}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
}
