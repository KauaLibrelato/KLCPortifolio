import Link from "next/link";
import { Bit, Footer } from "./shared";
import s from "./page.module.css";

export const metadata = { title: "Página não encontrada | KLC" };

export default function NotFound() {
  return (
    <div className={s.errorPage}>
      <main className={s.missing}>
        <div className={s.errorCode} aria-hidden="true">
          4<span><Bit /></span>4
        </div>
        <h1>Página não encontrada</h1>
        <p>O link pode ter mudado ou a página saiu do ar.</p>
        <div>
          <Link href="/" className={s.cta}>Voltar ao início</Link>
          <Link href="/#projetos">Ver projetos <span aria-hidden="true">→</span></Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
