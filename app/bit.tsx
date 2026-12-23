"use client";

import Image from "next/image";
import s from "./page.module.css";

export default function Bit() {
  return (
    <Image className={s.bit} src="/brand/Bit-Flutuante.webp"
      alt="" width={484} height={296}
      onPointerEnter={({ currentTarget, pointerType }) => {
        if (pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

        const animation = currentTarget.getAnimations().find(item => item instanceof CSSAnimation);
        if (animation?.playState === "finished" || animation?.playState === "paused") {
          animation.currentTime = 0;
          animation.play();
        }
      }}
    />
  );
}
