import Portrait from "./portrait";
import Link from "next/link";
import { companies, education, experience, personalProjects, profile, type PortfolioProject } from "./content";
import { Bit, Footer, Header } from "./shared";
import { fullName, pageMetadata, person } from "./seo";
import s from "./page.module.css";

export const metadata = pageMetadata(
  "/",
  `${fullName} | ${profile.role} · KLC`,
  `Conheça os projetos de desenvolvimento mobile e backend de ${fullName}, sua experiência profissional e formação acadêmica.`,
);

function ProjectList({ items }: { items: PortfolioProject[] }) {
  if (!items.length) return null;
  return (
    <ul className={s.list}>
      {items.map(project => (
        <li key={project.slug}>
          {project.status === "published" ? (
            <Link href={"/projetos/" + project.slug} prefetch={false}>
              <span>{project.name}{project.summary && <small>{project.summary}</small>}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : <div>{project.name}</div>}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <div className={s.wrap + " " + s.hero}>
          <div>
            <p className={s.handle}>{profile.handle}</p>
            <h1>{profile.first}<br />{profile.last}</h1>
            <p className={s.role}>{profile.role}</p>
            <p className={s.bio}>{profile.introduction}</p>
            <a className={s.cta} href="#projetos">Ver projetos <span aria-hidden="true">↓</span></a>
          </div>
          <Portrait />
          <Bit />
        </div>
        <section id="projetos" className={s.paper}>
          <div className={s.wrap}>
            <h2>{personalProjects.length ? "Projetos" : "Projetos profissionais"}</h2>
            <div className={s.collections}>
              {personalProjects.length > 0 && <div className={s.filters} role="group" aria-label="Categoria de projetos">
                <label>
                  <input type="radio" name="categoria" value="profissionais" defaultChecked />
                  Profissionais
                </label>
                <label>
                  <input type="radio" name="categoria" value="pessoais" />
                  Pessoais
                </label>
              </div>}
              <div className={s.professional}>
                {companies.map(({ company, projects }, index) => (
                  <details className={s.company} key={company} open={index === 0}>
                    <summary>
                      <h3>{company}</h3>
                      <span>{projects.length} {projects.length === 1 ? "projeto" : "projetos"}</span>
                    </summary>
                    <ProjectList items={projects} />
                  </details>
                ))}
              </div>
              <div className={s.personal}>
                <ProjectList items={personalProjects} />
              </div>
            </div>
          </div>
        </section>
        <section id="trajetoria" className={s.resume}>
          <div className={s.wrap + " " + s.history}>
            <h2>Experiência profissional</h2>
            <ol>
              {experience.map(({ company, roles, description }, index) => (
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
            <h2>Formação acadêmica</h2>
            <ol className={s.studies}>
              {education.map(({ institution, course, period, status }) => (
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
      <Footer />
    </>
  );
}
