"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, designs, lots, waLink, type Design } from "@/content/site";
import { Arrow, LotTag, Reg } from "./ui";

export function Vault() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const shown = filter === "All" ? designs : designs.filter((d) => d.category === filter);
  const count = (c: (typeof categories)[number]) => (c === "All" ? designs.length : designs.filter((d) => d.category === c).length);

  return (
    <section className="vault section section--ink" id="vault" aria-labelledby="vault-title">
      <div className="section__head section__head--split">
        <div>
          <LotTag {...lots.vault} tone="light" />
          <h2 id="vault-title" className="h2">
            Ready-made designs. <em>Your label</em> on them.
          </h2>
        </div>
        <p className="section__lede">
          Every piece in the vault is designed in-house by iDesign and available for sale to your clothing brand. Pick one, we
          swap in your branding and produce it. No designer, no guesswork.
        </p>
      </div>

      <div className="chips" role="toolbar" aria-label="Filter designs by category">
        {categories.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
            <sup>{String(count(c)).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} designs
      </p>

      <ul className="vault__grid">
        {shown.map((d) => (
          <Card key={d.id} d={d} no={designs.indexOf(d) + 1} />
        ))}
      </ul>
    </section>
  );
}

function Card({ d, no }: { d: Design; no: number }) {
  const [way, setWay] = useState(0);
  const w = d.ways[way];
  const msg = `Hi iCreate, I'd like to reserve the "${d.name}" design${d.ways.length > 1 ? ` (${w.label})` : ""} from the design vault for my brand.`;

  return (
    <li className="card">
      <div className="card__media">
        <Reg />
        {d.ways.map((x, i) => (
          <Image
            key={x.src}
            src={x.src}
            alt={`${d.name} mockup, ${x.label.toLowerCase()}`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 31vw"
            className={i === way ? "is-on" : ""}
            aria-hidden={i !== way}
          />
        ))}
        <span className="card__cat">{d.category}</span>
      </div>
      <div className="card__body">
        <p className="card__no">
          Design No. {String(no).padStart(3, "0")}
          <span>iDesign</span>
        </p>
        <h3 className="card__name">{d.name}</h3>
        {d.line && <p className="card__line">{d.line}</p>}
        <div className="card__foot">
          <div className="swatches" role={d.ways.length > 1 ? "radiogroup" : undefined} aria-label={`${d.name} colourway`}>
            {d.ways.map((x, i) =>
              d.ways.length > 1 ? (
                <button
                  key={x.label}
                  type="button"
                  role="radio"
                  aria-checked={i === way}
                  aria-label={x.label}
                  title={x.label}
                  className="swatch"
                  style={{ background: x.swatch }}
                  onClick={() => setWay(i)}
                />
              ) : (
                <span key={x.label} className="swatch swatch--static" style={{ background: x.swatch }} title={x.label} />
              ),
            )}
            <span className="swatches__label">{w.label}</span>
          </div>
          <a className="card__cta" href={waLink(msg)} target="_blank" rel="noopener noreferrer">
            Reserve <Arrow dir="ne" />
            <span className="sr-only"> the {d.name} design on WhatsApp</span>
          </a>
        </div>
      </div>
    </li>
  );
}
