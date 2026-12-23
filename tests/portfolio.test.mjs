import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { globSync, readFileSync } from "node:fs";

const read = path => readFileSync("out/" + path, "utf8");
const html = path => read(path + "index.html");
const sitemap = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]));
const origin = sitemap[0].origin;
const slugs = [
  "picpay-empresas", "nddmove", "useall-app", "izy-vistoriador",
  "livros-escolares", "imbraforte-blindados", "jugasa", "polipet", "darwin-saude",
];

test("Sitemap, idiomas, links internos e imagens", () => {
  assert.equal(new Set(sitemap.map(url => url.href)).size, sitemap.length);
  for (const { href, pathname } of sitemap) {
    const page = html(pathname);
    assert.ok(page.includes('rel="canonical" href="' + href + '"'), pathname);
    assert.ok(page.includes('hrefLang="en"') && page.includes('hrefLang="pt-BR"'));
    assert.ok(!page.includes('undefined</'));
    for (const [, link] of page.matchAll(/<a [^>]*?href="([/#][^"]*)"/g)) {
      const target = new URL(link, href);
      if (/\.(avif|gif|jpe?g|png|svg|webp)$/i.test(target.pathname)) {
        assert.ok(read(target.pathname).length, link);
        continue;
      }
      const destination = html(target.pathname);
      if (target.hash) assert.ok(destination.includes('id="' + target.hash.slice(1) + '"'), link);
    }
    for (const [tag] of page.matchAll(/<a [^>]*?href="https?:[^>]*>/g)) {
      assert.ok(tag.includes('target="_blank"') && tag.includes('rel="noopener"'), pathname + " abre fora da nova aba: " + tag);
    }
    for (const [, src] of page.matchAll(/<img [^>]*?src="(\/[^"]+)"/g)) {
      assert.ok(read(src).length, src);
    }
    for (const [, set] of page.matchAll(/<(?:img|source) [^>]*?srcSet="([^"]+)"/gi)) {
      for (const item of set.split(", ")) assert.ok(read(item.split(" ")[0]).length, item);
    }
  }
});

test("Política de segurança libera só os scripts de cada página", () => {
  const files = globSync("out/**/*.html");
  assert.ok(files.length > sitemap.length);
  for (const file of files) {
    const page = readFileSync(file, "utf8");
    const policies = [...page.matchAll(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/g)];
    assert.equal(policies.length, 1, file);
    const scripts = policies[0][1].match(/script-src ([^;]+)/)[1];
    assert.doesNotMatch(scripts, /unsafe/);
    for (const [, attributes, code] of page.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (attributes.includes("application/ld+json")) continue;
      assert.ok(scripts.includes(createHash("sha256").update(code).digest("base64")), file);
    }
  }
});

for (const en of [false, true]) {
  const home = en ? "/en/" : "/";
  const root = en ? "/en/projects/" : "/projetos/";
  const lang = en ? "en" : "pt-BR";
  test(lang + " · página de links e erro 404", () => {
    const hub = html(home + "links/");
    assert.ok(hub.includes('href="' + home + '#projetos"'));
    for (const name of ["GitHub", "LinkedIn", "Instagram", "X"]) assert.ok(hub.includes(">" + name + "<"));
    assert.ok(read(home + "404.html").includes(en ? "Page not found" : "Página não encontrada"));
  });
  test(lang + " · ordem, retorno e limites da navegação profissional", () => {
    const page = html(home);
    const listed = [...page.matchAll(/<li id="project-([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(listed.filter(slug => slugs.includes(slug)), slugs);
    for (const [i, slug] of slugs.entries()) {
      const path = root + slug + "/";
      const project = html(path);
      assert.ok(sitemap.some(url => url.href === origin + path));
      assert.ok(project.includes('<html lang="' + lang + '"'));
      assert.ok(project.includes('href="' + home + '#project-' + slug + '"'));
      const [context, photos, contribution] = (en ? ["Context", "Photos", "My contribution"] : ["Contexto", "Fotos", "Contribuição"])
        .map(title => project.indexOf("<dt>" + title + "</dt>"));
      assert.ok(context > 0 && context < photos && photos < contribution, slug + " fotos depois do contexto");
      assert.doesNotMatch(project, /Share project|Compartilhar projeto/);
      for (const [rel, adjacent] of [["prev", slugs[i+1]], ["next", slugs[i-1]]]) {
        const tag = project.match(new RegExp('<a[^>]*rel="' + rel + '"[^>]*>'))?.[0];
        assert.equal(tag?.match(/href="([^"]+)"/)?.[1], adjacent && root + adjacent + "/", slug + " " + rel);
      }
    }
  });
}
