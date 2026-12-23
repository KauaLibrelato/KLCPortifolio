import Image from "next/image";
import type { PortfolioProject } from "./content";
import s from "./page.module.css";

// Capa do projeto: uma tela larga (web) ou celulares lado a lado (apps).
export default function Cover({ project, phones = 3, eager = false }: { project: PortfolioProject; phones?: number; eager?: boolean }) {
  if (!project.image) return null;
  const wide = project.image.width > project.image.height;
  const images = [project.image, ...(project.gallery ?? [])].slice(0, wide ? 1 : phones);
  return (
    <span className={s.cover} data-wide={wide || undefined} data-tone={project.tone}>
      {images.map(({ src, width, height }) => (
        <Image key={src} src={src} alt="" width={width} height={height} loading={eager ? "eager" : "lazy"} />
      ))}
    </span>
  );
}
