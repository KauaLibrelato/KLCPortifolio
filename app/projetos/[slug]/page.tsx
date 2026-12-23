import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { details } from "../../content";
import { fullName, pageMetadata, siteUrl } from "../../seo";
import ShareProject from "./share";
import { Bit, Footer, Header } from "../../shared";
import s from "../../page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return details.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return details.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  const label = project.company ? `${project.name} · ${project.company}` : project.name;
  return pageMetadata(
    `/projetos/${project.slug}/`,
    `${label} | ${fullName}`,
    project.context ?? project.summary ?? `Projeto de ${fullName}.`,
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const sequence = details.filter(item => Boolean(item.company) === Boolean(project.company));
  const index = sequence.indexOf(project);
  const previous = sequence[index + 1];
  const next = sequence[index - 1];
  const sections = [
    ["Contexto", project.context],
    ["Contribuição", project.contribution],
    ["Resultado", project.result],
  ];
  return (
    <>
      <Header detail />
      <main id="conteudo" className={s.project} tabIndex={-1} key={project.slug}>
        <div className={s.progress} aria-hidden="true" />
        <div className={s.wrap + " " + s.intro}>
          <div className={s.tools}>
            <Link href="/#projetos" prefetch={false}><span aria-hidden="true">←</span> Projetos</Link>
            <ShareProject title={project.name} url={new URL(`projetos/${project.slug}/`, siteUrl).href} />
          </div>
          <p className={s.category}>
            {project.company ? `Projeto profissional · ${project.company}` : "Projeto pessoal"}
          </p>
          <h1>{project.name}</h1>
          {project.summary && <p>{project.summary}</p>}
        </div>
        <div className={s.paper}>
          <div className={s.wrap}>
            {project.image && (
              <Image className={s.cover} src={project.image.src} alt={project.image.alt}
                width={project.image.width} height={project.image.height}
                sizes="(max-width: 1440px) 90vw, 1240px" />
            )}
            <dl className={s.rows}>
              {sections.map(([title, text]) => text && (
                <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
              ))}
              {!!project.technologies?.length && (
                <div><dt>Tecnologias</dt><dd>{project.technologies.join(" · ")}</dd></div>
              )}
              {project.source && (
                <div><dt>Referência</dt><dd><a href={project.source}>Projetos no LinkedIn ↗</a></dd></div>
              )}
            </dl>
            {!!project.gallery?.length && (
              <section className={s.gallery} aria-label="Galeria do projeto">
                {project.gallery.map(({ src, alt, width, height, caption }) => (
                  <figure key={src}>
                    <a href={src} target="_blank" rel="noopener" aria-label={`Ampliar em nova aba: ${alt}`}>
                      <Image src={src} alt={alt} width={width} height={height} />
                    </a>
                    {caption && <figcaption>{caption}</figcaption>}
                  </figure>
                ))}
              </section>
            )}
            {sequence.length > 1 && (
              <nav className={s.neighbors} aria-label="Navegar entre projetos">
                {previous && (
                  <Link rel="prev" href={`/projetos/${previous.slug}/`} prefetch={false}>
                    <span><b aria-hidden="true">←</b> Anterior</span>
                    {previous.name}
                  </Link>
                )}
                {next && (
                  <Link rel="next" href={`/projetos/${next.slug}/`} prefetch={false}>
                    <span>Próximo <b aria-hidden="true">→</b></span>
                    {next.name}
                  </Link>
                )}
              </nav>
            )}
            <Link className={s.return} href="/#projetos" prefetch={false}><Bit /> Todos os projetos <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
