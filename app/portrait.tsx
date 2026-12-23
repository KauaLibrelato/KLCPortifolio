"use client";

import Image from "next/image";
import s from "./page.module.css";

export default function Portrait() {
  return (
    <div className={s.portrait}
      onPointerMove={({ currentTarget, clientX, clientY, pointerType }) => {
        if (pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        const bounds = currentTarget.getBoundingClientRect();
        const x = (clientX - bounds.left) / bounds.width - 0.5;
        const y = (clientY - bounds.top) / bounds.height - 0.5;
        currentTarget.style.setProperty("--look", `translate(${x * 18}px, ${y * 14}px) rotate(${x * 5}deg)`);
      }}
      onPointerLeave={({ currentTarget }) => currentTarget.style.removeProperty("--look")}>
      <picture>
        <source
          srcSet="/brand/character/cabeca-480.webp 480w, /brand/character/cabeca-768.webp 768w, /brand/character/cabeca-transparente.webp 1254w"
          sizes="(max-width: 700px) min(78vw, 352px), min(39vw, 560px)"
        />
        <Image src="/brand/character/cabeca-transparente.webp" width={1254} height={1254}
          alt="" loading="eager" fetchPriority="high" />
      </picture>
    </div>
  );
}
