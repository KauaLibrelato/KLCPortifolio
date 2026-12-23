import Link from "next/link";
import { Bit, Footer } from "./shared";
import s from "./page.module.css";


export default function Missing({ en }: { en: boolean }) {
  return (
    <div className={s.errorPage}>
      <main className={s.missing}>
        <div className={s.errorCode} aria-hidden="true">
          4<span><Bit /></span>4
        </div>
        <h1>{en ? "Page not found" : "Página não encontrada"}</h1>
        <p>{en ? "The link may have changed or the page may have been removed." : "O link pode ter mudado ou a página saiu do ar."}</p>
        <div>
          <Link href={en ? "/en/" : "/"} className={s.cta}>{en ? "Back home" : "Voltar ao início"}</Link>
          <Link href={en ? "/en/#projetos" : "/#projetos"}>{en ? "View projects" : "Ver projetos"} <span aria-hidden="true">→</span></Link>
        </div>
      </main>
      <Footer en={en} />
    </div>
  );
}
