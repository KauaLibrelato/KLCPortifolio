import { courses, jobs, englishProfile, projects } from "./english";
import { paths } from "./paths";
import Portrait from "./portrait";
import Link from "next/link";
import { companies, education, experience, personalProjects, profile, type PortfolioProject } from "./content";
import Closing from "./closing";
import Cover from "./cover";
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

function ProjectGrid({ items, en }: { en: boolean; items: PortfolioProject[] }) {
  return (
    <ul className={s.grid}>
      {items.map((project, index) => (
        <li id={"project-" + project.slug} key={project.slug} className={s.card}>
          <Link href={paths(en).project(project.slug)} prefetch={false}>
            <Cover project={project} phones={index ? 2 : 3} />
            <h3>{project.name}</h3>
            {project.summary && <p>{en ? projects[project.slug]?.summary : project.summary}</p>}
            {project.company && <span className={s.cardCompany}>{project.company}</span>}
          </Link>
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
            <div className={s.showcase}>
              <h2>{en ? "Projects" : "Projetos"}</h2>
              <div className={s.filters} role="group" aria-label={en ? "Project category" : "Categoria de projetos"}>
                <label>
                  <input type="radio" name="categoria" value="profissionais" defaultChecked />
                  {en ? "Professional" : "Profissionais"}
                </label>
                <label>
                  <input type="radio" name="categoria" value="pessoais" />
                  {en ? "Personal" : "Pessoais"}
                </label>
              </div>
              <div className={s.professional} data-category="profissionais">
                <ProjectGrid en={en} items={companies.flatMap(group => group.projects)} />
              </div>
              <div className={s.personal} data-category="pessoais">
                <ProjectGrid en={en} items={personalProjects} />
              </div>
            </div>
          </div>
        </section>
        <section id="trajetoria" className={s.resume}>
          <div className={s.wrap}>
            <h2>{en ? "Work experience" : "Experiência profissional"}</h2>
            <ol className={s.steps}>
              {work.map(({ company, roles, description }) => (
                <li key={company}>
                  <h3>{company}</h3>
                  {roles.map(role => (
                    <p className={s.position} key={role.title}>
                      <strong>{role.title}</strong>
                      <span>{role.period}</span>
                    </p>
                  ))}
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="formacao" className={s.paper}>
          <div className={s.wrap + " " + s.education}>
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
        <Closing en={en} />
      </main>
      <Footer en={en} home />
    </>
  );
}
