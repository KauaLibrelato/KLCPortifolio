"use client";

import { useEffect, useRef, useState } from "react";
import s from "./page.module.css";

const links = [
  ["inicio", "Início"],
  ["projetos", "Projetos"],
  ["trajetoria", "Experiência"],
  ["formacao", "Formação"],
  ["contato", "Contato"],
];

export default function Navigation({ detail }: { detail: boolean }) {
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
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [detail]);

  const items = links.map(([id, label]) => (
    <a key={id} href={id === "contato" ? "#contato" : "/#" + id}
       aria-current={active === id ? "location" : undefined}
       onClick={() => { if (menu.current) menu.current.open = false; }}>
      {label}
    </a>
  ));

  return (
    <nav aria-label="Principal">
      <div className={s.desktop}>{items.slice(0, -1)}</div>
      <details className={s.menu} ref={menu}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.open = false;
          }
        }}>
        <summary aria-label="Menu principal"><span /></summary>
        <div>{items}</div>
      </details>
      <a className={s.backTop} href="#inicio" aria-label="Voltar ao topo"
         data-visible={showTop} onClick={() => { if (menu.current) menu.current.open = false; }}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2.25">
          <path d="M5 12 12 5 19 12M12 5v15" />
        </svg>
      </a>
    </nav>
  );
}
