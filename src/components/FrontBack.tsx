"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Reg } from "./ui";

/**
 * Drag to compare the front and back mockups of the same piece. A native range
 * input does the work, so it is keyboard and screen-reader friendly for free.
 */
export function FrontBack() {
  const [pos, setPos] = useState(52);
  return (
    <figure className="fb" style={{ "--pos": `${pos}%` } as CSSProperties}>
      <div className="fb__frame">
        <Reg />
        <Image className="fb__img" src="/vault/zip-hoodie.webp" alt="Piped zip hoodie mockup, front view" fill sizes="(max-width: 900px) 92vw, 44vw" />
        <div className="fb__back">
          <Image className="fb__img" src="/vault/no-map-hoodie.webp" alt="The same hoodie, back view with the No Map print" fill sizes="(max-width: 900px) 92vw, 44vw" />
        </div>
        <span className="fb__line" aria-hidden="true">
          <i />
        </span>
        <span className="fb__label fb__label--l">Front</span>
        <span className="fb__label fb__label--r">Back</span>
        <input
          className="fb__range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare the front and back mockups"
        />
      </div>
      <figcaption>
        <span>Fig. B</span> Piped zip hoodie, front and back. Drag to compare.
      </figcaption>
    </figure>
  );
}
