"use client";

import { useRef, useState } from "react";
import s from "./page.module.css";

export default function ShareProject({ title, url, en }: { en: boolean; title: string; url: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [nativeShare, setNativeShare] = useState(false);

  function open() {
    setMessage("");
    setNativeShare(typeof navigator.share === "function");
    dialog.current?.showModal();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage(en ? "Link copied!" : "Link copiado!");
    } catch {
      field.current?.focus();
      field.current?.select();
      setMessage(en ? "Select and copy the address above." : "Selecione e copie o endereço acima.");
    }
  }

  async function share() {
    try {
      await navigator.share({ title, url });
      dialog.current?.close();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage(en ? "Use Copy link to share this project." : "Use o botão Copiar link para compartilhar.");
      }
    }
  }

  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M12 15V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2" />
        </svg>
        {en ? "Share" : "Compartilhar"}
      </button>
      <dialog ref={dialog} className={s.shareBox} aria-labelledby="share-title">
        <form method="dialog">
          <h2 id="share-title">{en ? "Share project" : "Compartilhar projeto"}</h2>
          <button aria-label={en ? "Close" : "Fechar"}>×</button>
        </form>
        <p>{title}</p>
        <input ref={field} value={url} readOnly aria-label={en ? "Project link" : "Link do projeto"} onFocus={e => e.target.select()} />
        <div>
          <button type="button" onClick={copy}>{en ? "Copy link" : "Copiar link"}</button>
          {nativeShare && <button type="button" onClick={share}>{en ? "More options" : "Mais opções"}</button>}
        </div>
        <small role="status">{message}</small>
      </dialog>
    </>
  );
}
