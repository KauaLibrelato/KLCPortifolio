import type { PortfolioProject } from "./content";
import s from "./page.module.css";

// Versão menor de cada foto usada em capas: 720 px nas telas web e 400 px nos celulares.
const small = (src: string) => src.replace(".webp", "-menor.webp");

// Capa do projeto: uma tela larga (web) ou celulares lado a lado (apps).
export default function Cover({ project, phones = 3, eager = false }: { project: PortfolioProject; phones?: number; eager?: boolean }) {
  if (!project.image) return null;
  const wide = project.image.width > project.image.height;
  const smallWidth = wide ? 720 : 400;
  const images = [project.image, ...(project.gallery ?? [])].slice(0, wide ? 1 : phones);
  return (
    <span className={s.cover} data-wide={wide || undefined} data-tone={project.tone}>
      {images.map(({ src, width, height }) => (
        // eslint-disable-next-line @next/next/no-img-element -- o Image não gera srcset na exportação estática.
        <img key={src} src={src} srcSet={width > smallWidth ? `${small(src)} ${smallWidth}w, ${src} ${width}w` : undefined} alt="" width={width} height={height}
          loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
          sizes={eager
            ? (wide ? "(max-width: 700px) 88vw, min(44vw, 620px)" : "(max-width: 700px) 38vw, min(19vw, 270px)")
            : (wide ? "auto, (max-width: 700px) 76vw, min(36vw, 530px)" : "auto, (max-width: 700px) 45vw, 220px")} />
      ))}
    </span>
  );
}
