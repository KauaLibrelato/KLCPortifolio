"use client";

import type { ReactNode } from "react";
import s from "./page.module.css";

// A capa também abre o carrossel. O diálogo com id "fotos" fica em photos.tsx.
const opens = { command: "show-modal", commandfor: "fotos" };

export default function OpenPhotos({ label, children }: { label: string; children: ReactNode }) {
  return (
    <button type="button" className={s.opening} aria-label={label} {...opens}
      onClick={() => {
        const dialog = document.getElementById("fotos");
        if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
      }}>
      {children}
    </button>
  );
}
