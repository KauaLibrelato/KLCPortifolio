"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import type { ProjectImage } from "./content";
import s from "./page.module.css";

// O navegador abre e fecha o carrossel sozinho, mesmo se o clique vier antes do JavaScript.
// Navegadores sem suporte a `command` usam o onClick.
const opens = { command: "show-modal", commandfor: "fotos" };
const closes = { command: "close", commandfor: "fotos" };

export default function Photos({ name, photos, en }: { name: string; photos: ProjectImage[]; en: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0, index: 0, timer: 0 });
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const several = total > 1;
  const store = photos.find(photo => photo.store)?.store;
  const describe = (photo: ProjectImage, i: number) =>
    (photo.store ? (en ? `Official screenshot of ${name}` : `Captura oficial de ${name}`) : (en && photo.altEn) || photo.alt)
    + (several ? ` (${i + 1} ${en ? "of" : "de"} ${total})` : "");
  const step = () => {
    const [first, second] = track.current?.children ?? [];
    return second ? (second as HTMLElement).offsetLeft - (first as HTMLElement).offsetLeft : 1;
  };
  const go = (i: number, behavior: ScrollBehavior = "auto") =>
    track.current?.scrollTo({ left: ((i + total) % total) * step(), behavior });

  // No toque o navegador já arrasta sozinho. Aqui é só para o mouse.
  const startDrag = (event: PointerEvent<HTMLUListElement>) => {
    drag.current.moved = false;
    if (event.pointerType !== "mouse" || event.button !== 0 || !several) return;
    window.clearTimeout(drag.current.timer);
    drag.current = { active: true, moved: false, x: event.clientX, left: event.currentTarget.scrollLeft, index, timer: 0 };
  };
  const moveDrag = (event: PointerEvent<HTMLUListElement>) => {
    const list = event.currentTarget;
    const distance = event.clientX - drag.current.x;
    if (!drag.current.active || (!drag.current.moved && Math.abs(distance) < 5)) return;
    if (!drag.current.moved) {
      drag.current.moved = true;
      list.setPointerCapture(event.pointerId);
      list.dataset.dragging = "true";
      list.style.scrollSnapType = "none";
    }
    list.scrollTo({ left: drag.current.left - distance, behavior: "instant" });
  };
  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (!drag.current.moved) return;
    const list = event.currentTarget;
    const distance = drag.current.x - event.clientX;
    const slides = Math.abs(distance) < 40 ? 0 : Math.sign(distance) * Math.max(1, Math.round(Math.abs(distance) / step()));
    delete list.dataset.dragging;
    go(Math.min(total - 1, Math.max(0, drag.current.index + slides)));
    // O encaixe só volta depois da animação, para a foto não pular.
    drag.current.timer = window.setTimeout(() => { list.style.scrollSnapType = ""; }, 600);
  };

  return (
    <>
      <button type="button" className={s.photosOpen} aria-haspopup="dialog" {...opens}
        onClick={() => {
          dialog.current?.showModal();
          go(0, "instant");
        }}>
        {several ? (en ? `View ${total} photos` : `Ver ${total} fotos`) : (en ? "View photo" : "Ver foto")}
      </button>
      {store && (
        <p className={s.photosNote}>
          {en ? `Official ${store} screenshot${several ? "s" : ""}. The version shown may be newer than my work.`
            : `${several ? "Capturas oficiais" : "Captura oficial"} da ${store}. A versão exibida pode ser posterior à minha atuação.`}
        </p>
      )}
      <dialog ref={dialog} id="fotos" className={s.viewer} data-wide={photos[0].width > photos[0].height || undefined} style={{ "--ratio": photos[0].width / photos[0].height } as CSSProperties} aria-label={en ? `${name} photos` : `Fotos de ${name}`}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          go(index + (event.key === "ArrowLeft" ? -1 : 1));
        }}>
        <button type="button" className={s.viewerClose} aria-label={en ? "Close" : "Fechar"} {...closes} onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" /></svg>
        </button>
        <ul ref={track} className={s.track}
          onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}
          onClickCapture={event => {
            if (!drag.current.moved) return;
            drag.current.moved = false;
            event.stopPropagation();
          }}
          onScroll={event => setIndex(Math.min(total - 1, Math.max(0, Math.round(event.currentTarget.scrollLeft / step()))))}
          onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          {photos.map((photo, i) => (
            <li key={photo.src} data-current={i === index} onClick={() => go(i)}>
              <Image src={photo.src} alt={describe(photo, i)} width={photo.width} height={photo.height} draggable={false} />
              {photo.caption && <p>{photo.caption}</p>}
            </li>
          ))}
        </ul>
        {several && (
          <div className={s.dots}>
            {photos.map((photo, i) => (
              <button type="button" key={photo.src} aria-current={i === index}
                aria-label={en ? `Photo ${i + 1} of ${total}` : `Foto ${i + 1} de ${total}`} onClick={() => go(i)} />
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
