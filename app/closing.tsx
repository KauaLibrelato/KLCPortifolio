import Image from "next/image";
import { contacts } from "./content";
import s from "./page.module.css";

export default function Closing({ en }: { en: boolean }) {
  return (
    <section id="contato" className={s.closing}>
      <div className={s.wrap}>
        <div>
          <h2>{en ? "Let’s talk." : "Bora conversar?"}</h2>
          <p>{en
            ? "Want to know more about one of these projects? Message me on LinkedIn or on social media."
            : "Quer saber mais sobre algum projeto? Me chama no LinkedIn ou nas redes."}</p>
          <a className={s.cta + " " + s.ctaDark} href={contacts.LinkedIn} target="_blank" rel="noopener">
            {en ? "Message me on LinkedIn" : "Chamar no LinkedIn"} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <Image src="/brand/character/acenando.webp" alt="" width={900} height={627} />
      </div>
    </section>
  );
}
