export function paths(en: boolean) {
  const home = en ? "/en/" : "/";
  const projects = en ? "/en/projects/" : "/projetos/";
  return {
    home,
    links: home + "links/",
    project: (slug: string) => projects + slug + "/",
    back: (slug: string) => home + "#project-" + slug,
  };
}
