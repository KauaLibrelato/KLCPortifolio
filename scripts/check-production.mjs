const origin = new URL(process.argv[2] ?? "https://klc-dev.klcdevv.workers.dev/");
const failures = [];
const assets = new Set();
const external = new Set();
const pages = new Map();

async function request(url, expected = 200) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (response.status !== expected) {
    throw new Error(`${url}: HTTP ${response.status} (expected ${expected})`);
  }
  return response;
}

async function check(label, action) {
  try {
    await action();
    console.log("OK", label);
  } catch (error) {
    failures.push(label);
    console.error("FAIL", label, error.message);
  }
}

const sitemap = await (await request(new URL("/sitemap.xml", origin))).text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]));
if (urls.length === 0) throw new Error("Empty sitemap");

for (const url of urls) {
  await check(url.pathname, async () => {
    if (url.origin !== origin.origin) throw new Error("Unexpected sitemap origin");
    const html = await (await request(url)).text();
    const language = url.pathname.startsWith("/en/") ? "en" : "pt-BR";
    if (!html.includes(`<html lang="${language}"`)) throw new Error("Wrong page language");
    if (!html.includes(`rel="canonical" href="${url.href}"`)) throw new Error("Wrong canonical URL");
    pages.set(url.pathname, html);
    for (const [, address] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      const target = new URL(address.replaceAll("&amp;", "&"), url);
      if (target.protocol !== "https:" && target.protocol !== "http:") continue;
      if (target.origin !== origin.origin) external.add(target.href);
      else if (/\.(avif|gif|jpe?g|png|svg|webp)$/i.test(target.pathname)) assets.add(target.href);
    }
    for (const [, address] of html.matchAll(/<(?:img|script|link) [^>]*?(?:src|href)="(\/[^"]+)"/g)) {
      const asset = new URL(address.replaceAll("&amp;", "&"), url);
      if (asset.origin === origin.origin) assets.add(asset.href);
    }
  });
}

for (const [path, html] of pages) {
  await check(path + " internal links", async () => {
    for (const [, address] of html.matchAll(/<a [^>]*?href="([/#][^"]*)"/g)) {
      const target = new URL(address.replaceAll("&amp;", "&"), new URL(path, origin));
      if (target.origin !== origin.origin) continue;
      if (assets.has(target.href)) continue;
      const destination = pages.get(target.pathname);
      if (!destination) throw new Error(`Missing page: ${target.pathname}`);
      if (target.hash && !destination.includes(`id="${target.hash.slice(1)}"`)) {
        throw new Error(`Missing anchor: ${target.pathname}${target.hash}`);
      }
    }
  });
}

for (const url of assets) {
  await check(new URL(url).pathname, async () => {
    const response = await request(url);
    await response.body?.cancel();
  });
}
await check("robots.txt", async () => {
  const text = await (await request(new URL("/robots.txt", origin))).text();
  if (!text.includes(new URL("/sitemap.xml", origin).href)) throw new Error("Sitemap missing from robots.txt");
});
for (const [path, title] of [["/klc-check-missing/", "Página não encontrada"], ["/en/klc-check-missing/", "Page not found"]]) {
  await check(path, async () => {
    const html = await (await request(new URL(path, origin), 404)).text();
    if (!html.includes(title)) throw new Error("Wrong 404 page");
  });
}

// External services may restrict automated requests. Report availability for manual review.
for (const url of external) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) console.warn("REVIEW external link", response.status, url);
    else console.log("OK external link", url);
    await response.body?.cancel();
  } catch (error) {
    console.warn("REVIEW external link", url, error.message);
  }
}

console.log(`Checked ${urls.length} pages, ${assets.size} assets and ${external.size} external links.`);
if (failures.length) {
  console.error("Failed checks:", failures.join(", "));
  process.exitCode = 1;
}
