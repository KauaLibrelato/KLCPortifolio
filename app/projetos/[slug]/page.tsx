import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { details } from "../../content";
import { fullName, pageMetadata } from "../../seo";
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
  const sections = [
    ["Contexto", project.context],
    ["Contribuição", project.contribution],
    ["Resultado", project.result],
  ];
  return (
    <>
      <Header detail />
      <main id="conteudo" tabIndex={-1}>
        <div className={s.wrap + " " + s.intro}>
          <Link href="/#projetos"><span aria-hidden="true">←</span> Voltar aos projetos</Link>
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
            <Link className={s.return} href="/#projetos"><Bit /> Todos os projetos <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
