import { paths } from "./paths";
import { projects } from "./english";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { details } from "./content";
import { fullName, pageMetadata } from "./seo";
import { Bit, Footer, Header } from "./shared";
import s from "./page.module.css";

export function generateStaticParams() {
  return details.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getProject(params: Props["params"], en: boolean) {
  const { slug } = await params;
  const project = details.find(project => project.slug === slug) ?? notFound();
  return en ? { ...project, ...projects[slug] } : project;
}

export async function projectMetadata({ params }: Props, en: boolean) {
  const project = await getProject(params, en);
  const label = project.company ? `${project.name} · ${project.company}` : project.name;
  return pageMetadata(
    `/projetos/${project.slug}/`,
    `${label} | ${fullName}`,
    project.context ?? project.summary ?? (en ? `A project by ${fullName}.` : `Projeto de ${fullName}.`),
    en,
  );
}

export default async function ProjectPage({ params, en }: Props & { en: boolean }) {
  const route = paths(en);
  const project = await getProject(params, en);
  const sequence = details.filter(item => Boolean(item.company) === Boolean(project.company));
  const index = sequence.findIndex(item => item.slug === project.slug);
  const previous = sequence[index + 1];
  const next = sequence[index - 1];
  const sections = [
    [en ? "Context" : "Contexto", project.context],
    [en ? "My contribution" : "Contribuição", project.contribution],
    [en ? "Outcome" : "Resultado", project.result],
  ];
  return (
    <>
      <Header en={en} slug={project.slug} />
      <main id="conteudo" className={s.project} tabIndex={-1} key={project.slug}>
        <div className={s.progress} aria-hidden="true" />
        <div className={s.wrap + " " + s.intro}>
          <a className={s.projectBack} href={route.back(project.slug)}><span aria-hidden="true">←</span> {en ? "Projects" : "Projetos"}</a>
          <p className={s.category}>
            {project.company ? `${en ? "Professional project" : "Projeto profissional"} · ${project.company}` : (en ? "Personal project" : "Projeto pessoal")}
          </p>
          <h1>{project.name}</h1>
          {project.summary && <p>{project.summary}</p>}
        </div>
        <div className={s.paper}>
          <div className={s.wrap}>
            {project.image && (
              <figure className={s.projectMedia}>
                <a href={project.image.src} target="_blank" rel="noopener"
                  aria-label={en ? `Enlarge ${project.name} image in a new tab` : `Ampliar imagem de ${project.name} em nova aba`}>
                  <Image className={s.cover} src={project.image.src}
                    alt={project.image.store ? (en ? `Official screenshot of ${project.name}` : `Captura oficial de ${project.name}`) : project.image.alt}
                    width={project.image.width} height={project.image.height} />
                </a>
                {(project.image.store || project.image.caption) && (
                  <figcaption>
                    {project.image.store
                      ? (en ? `Official ${project.image.store} screenshot. The version shown may be newer than my work.` : `Captura oficial da ${project.image.store}. A versão exibida pode ser posterior à minha atuação.`)
                      : project.image.caption}
                  </figcaption>
                )}
              </figure>
            )}
            <dl className={s.rows}>
              {sections.map(([title, text]) => text && (
                <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
              ))}
              {!!project.technologies?.length && (
                <div><dt>{en ? "Technologies" : "Tecnologias"}</dt><dd>{project.technologies.join(" · ")}</dd></div>
              )}
              {project.stores && (
                <div>
                  <dt>{en ? "App listings" : "Lojas do aplicativo"}</dt>
                  <dd>
                    {project.stores.appStore && (
                      <a href={project.stores.appStore}>
                        App Store{project.stores.appStoreVersion && ` · ${project.stores.appStoreVersion}`} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.stores.appStore && project.stores.googlePlay && " · "}
                    {project.stores.googlePlay && <a href={project.stores.googlePlay}>Google Play <span aria-hidden="true">↗</span></a>}
                  </dd>
                </div>
              )}
            </dl>
            {!!project.gallery?.length && (
              <section className={s.gallery} aria-label={en ? "Project gallery" : "Galeria do projeto"}>
                {project.gallery.map(({ src, alt, width, height, caption }) => (
                  <figure key={src}>
                    <a href={src} target="_blank" rel="noopener" aria-label={`${en ? "Enlarge in a new tab" : "Ampliar em nova aba"}: ${alt}`}>
                      <Image src={src} alt={alt} width={width} height={height} />
                    </a>
                    {caption && <figcaption>{caption}</figcaption>}
                  </figure>
                ))}
              </section>
            )}
            {sequence.length > 1 && (
              <nav className={s.neighbors} aria-label={en ? "Project navigation" : "Navegar entre projetos"}>
                {previous && (
                  <Link rel="prev" href={route.project(previous.slug)} prefetch={false}>
                    <span><b aria-hidden="true">←</b> {en ? "Previous" : "Anterior"}</span>
                    {previous.name}
                  </Link>
                )}
                {next && (
                  <Link rel="next" href={route.project(next.slug)} prefetch={false}>
                    <span>{en ? "Next" : "Próximo"} <b aria-hidden="true">→</b></span>
                    {next.name}
                  </Link>
                )}
              </nav>
            )}
            <Link className={s.return} href={route.home + "#projetos"} prefetch={false}><Bit /> {en ? "All projects" : "Todos os projetos"} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </main>
      <Footer en={en} />
    </>
  );
}
