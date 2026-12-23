"use client";

import { useEffect, useRef, useState } from "react";
import { paths } from "./paths";
import s from "./page.module.css";

const links = [
  ["inicio", "Início", "Home"],
  ["projetos", "Projetos", "Projects"],
  ["trajetoria", "Experiência", "Experience"],
  ["formacao", "Formação", "Education"],
  ["contato", "Contato", "Contact"],
];

export default function Navigation({ en, slug }: { en: boolean; slug?: string }) {
  const detail = Boolean(slug);
  const route = paths(en);
  const other = paths(!en);
  const menu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState(detail ? "projetos" : "inicio");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    };
    const closeOutside = (event: PointerEvent) => {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) {
        menu.current.open = false;
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    function reveal() {
      if (detail || !/^#(project|company)-/.test(location.hash)) return;
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      const company = target.closest("details");
      const category = company ? "profissionais" : "pessoais";
      const radio = document.querySelector<HTMLInputElement>(`input[value="${category}"]`);
      if (radio) radio.checked = true;
      if (company) company.open = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const link = target.querySelector<HTMLElement>("a, summary");
        link?.focus({ preventScroll: true });
        target.scrollIntoView({ block: "center", behavior: "instant" });
      });
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    const sections = links.map(([id]) => document.getElementById(id)).reverse();
    const update = () => {
      setShowTop(window.scrollY > window.innerHeight * 0.65);
      if (detail) return;
      const section = sections.find(el => el && el.getBoundingClientRect().top <= Math.max(90, window.innerHeight * 0.3));
      setActive(section?.id ?? "inicio");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", reveal);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [detail]);

  const items = links.map(([id, label, english]) => (
    <a key={id} href={id === "contato" ? "#contato" : route.home + "#" + id}
       aria-current={active === id ? "location" : undefined}
       onClick={() => { if (menu.current) menu.current.open = false; }}>
      {en ? english : label}
    </a>
  ));

  return (
    <nav aria-label={en ? "Main" : "Principal"}>
      <div className={s.desktop}>{items.slice(0, -1)}</div>
      <a className={s.language} href={slug ? other.project(slug) : other.home}
        hrefLang={en ? "pt-BR" : "en"} lang={en ? "pt-BR" : "en"}
        aria-label={en ? "Mudar para português" : "Switch to English"}
        onClick={event => {
          if (!slug) event.currentTarget.hash = location.hash;
        }}>
        {en ? "PT" : "EN"}
      </a>
      <details className={s.menu} ref={menu}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.open = false;
          }
        }}>
        <summary aria-label={en ? "Main menu" : "Menu principal"}><span /></summary>
        <div>{items}<a href={route.links}>{en ? "KLC links" : "Links KLC"}</a></div>
      </details>
      <a className={s.backTop} href="#inicio" aria-label={en ? "Back to top" : "Voltar ao topo"}
         data-visible={showTop} onClick={() => { if (menu.current) menu.current.open = false; }}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2.25">
          <path d="M5 12 12 5 19 12M12 5v15" />
        </svg>
      </a>
    </nav>
  );
}
