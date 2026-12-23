import { courses, jobs, englishProfile, projects } from "./english";
import { paths } from "./paths";
import Portrait from "./portrait";
import Link from "next/link";
import { companies, education, experience, personalProjects, profile, type PortfolioProject } from "./content";
import { Bit, Footer, Header } from "./shared";
import { fullName, pageMetadata, person } from "./seo";
import s from "./page.module.css";

export function homeMetadata(en: boolean) {
  return pageMetadata(
    "/",
    `${fullName} | ${en ? englishProfile.role : profile.role} · KLC`,
    en ? `Explore ${fullName}’s mobile and backend projects, work experience and education.` : `Conheça os projetos de desenvolvimento mobile e backend de ${fullName}, sua experiência profissional e formação acadêmica.`,
    en,
  );
}

function ProjectList({ items, en }: { en: boolean; items: PortfolioProject[] }) {
  if (!items.length) return null;
  return (
    <ul className={s.list}>
      {items.map(project => (
        <li id={"project-" + project.slug} key={project.slug}>
          {project.status === "published" ? (
            <Link href={paths(en).project(project.slug)} prefetch={false}>
              <span>{project.name}{project.summary && <small>{en ? projects[project.slug]?.summary : project.summary}</small>}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : <div>{project.name}</div>}
        </li>
      ))}
    </ul>
  );
}

export default function Home({ en }: { en: boolean }) {
  const bio = en ? englishProfile : profile;
  const work = experience.map(item => en ? {
    ...item,
    description: jobs[item.company].description,
    roles: item.roles.map((role, i) => ({ ...role, period: jobs[item.company].periods[i] })),
  } : item);
  const studies = education.map(item => en ? { ...item, ...courses[item.institution] } : item);
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...person, jobTitle: bio.role, url: new URL(paths(en).home, person.url) }).replace(/</g, "\\u003c") }} />
      <Header en={en} />
      <main id="conteudo" tabIndex={-1}>
        <div className={s.wrap + " " + s.hero}>
          <div>
            <p className={s.handle}>{profile.handle}</p>
            <h1>{profile.first}<br />{profile.last}</h1>
            <p className={s.role}>{bio.role}</p>
            <p className={s.bio}>{bio.introduction}</p>
            <a className={s.cta} href="#projetos">{en ? "View projects" : "Ver projetos"} <span aria-hidden="true">↓</span></a>
          </div>
          <Portrait />
          <Bit />
        </div>
        <section id="projetos" className={s.paper}>
          <div className={s.wrap}>
            <h2>{personalProjects.length ? (en ? "Projects" : "Projetos") : (en ? "Professional projects" : "Projetos profissionais")}</h2>
            <div className={s.collections}>
              {personalProjects.length > 0 && <div className={s.filters} role="group" aria-label={en ? "Project category" : "Categoria de projetos"}>
                <label>
                  <input type="radio" name="categoria" value="profissionais" defaultChecked />
                  {en ? "Professional" : "Profissionais"}
                </label>
                <label>
                  <input type="radio" name="categoria" value="pessoais" />
                  {en ? "Personal" : "Pessoais"}
                </label>
              </div>}
              <div className={s.professional}>
                {companies.map(({ id, company, projects }, index) => (
                  <details className={s.company} id={"company-" + id} key={company} open={index === 0}>
                    <summary>
                      <h3>{company}</h3>
                      <span>{projects.length} {en ? "project" : "projeto"}{projects.length !== 1 && "s"}</span>
                    </summary>
                    <ProjectList en={en} items={projects} />
                  </details>
                ))}
              </div>
              <div className={s.personal}>
                <ProjectList en={en} items={personalProjects} />
              </div>
            </div>
          </div>
        </section>
        <section id="trajetoria" className={s.resume}>
          <div className={s.wrap + " " + s.history}>
            <h2>{en ? "Work experience" : "Experiência profissional"}</h2>
            <ol>
              {work.map(({ company, roles, description }, index) => (
                <li key={company}>
                  <details className={s.job} open={index === 0}>
                    <summary>
                      <h3>{company}</h3>
                      <span className={s.positions}>
                        {roles.map(role => (
                          <span className={s.position} key={role.title}
                            data-current={"current" in role && role.current ? true : undefined}>
                            <strong>{role.title}</strong>
                            <span>{role.period}</span>
                          </span>
                        ))}
                      </span>
                    </summary>
                    <div className={s.companySummary}>
                      <p>{description}</p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="formacao" className={s.paper}>
          <div className={s.wrap}>
            <h2>{en ? "Education" : "Formação acadêmica"}</h2>
            <ol className={s.studies}>
              {studies.map(({ institution, course, period, status }) => (
                <li key={institution}>
                  <div>
                    <strong>{institution}</strong>
                    <h3>{course}</h3>
                  </div>
                  <div>
                    <span>{period}</span>
                    <p>{status}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer en={en} />
    </>
  );
}
