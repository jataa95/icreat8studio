"use client";

import { useState, type FormEvent } from "react";
import { lots, makingOptions, quantityOptions, site, stageOptions, waLink } from "@/content/site";
import { Arrow, LotTag, WhatsAppIcon } from "./ui";

/** A small, stable docket number derived from what has been typed, so it reads like a real job ticket. */
function docketNo(seed: string) {
  let h = 7;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return String(h).padStart(4, "0");
}

export function Start() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [making, setMaking] = useState<string[]>([]);
  const [stage, setStage] = useState("");
  const [qty, setQty] = useState("");
  const [notes, setNotes] = useState("");

  const toggle = (x: string) => setMaking((m) => (m.includes(x) ? m.filter((y) => y !== x) : [...m, x]));

  const lines = [
    `Hi iCreate, I'd like to start a production run.`,
    name && `Name: ${name}`,
    brand && `Brand: ${brand}`,
    making.length > 0 && `Making: ${making.join(", ")}`,
    stage && `Stage: ${stage}`,
    qty && `Quantity: ${qty}`,
    notes && `Notes: ${notes}`,
  ].filter(Boolean) as string[];
  const message = lines.join("\n");
  const no = docketNo(name + brand + making.join() + stage + qty);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="start section" id="start" aria-labelledby="start-title">
      <div className="section__head">
        <LotTag {...lots.start} />
        <h2 id="start-title" className="h2">
          Open a docket. <em>We&rsquo;ll take it from here.</em>
        </h2>
        <p className="section__lede">
          Tell us what you are making and we will reply on WhatsApp with next steps and a quote. Takes a minute, no commitment.
        </p>
      </div>

      <div className="start__grid">
        <form className="form" onSubmit={submit}>
          <div className="form__row">
            <label className="field">
              <span>Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ada Obi" />
            </label>
            <label className="field">
              <span>Brand name</span>
              <input value={brand} onChange={(e) => setBrand(e.target.value)} autoComplete="organization" placeholder="Working title is fine" />
            </label>
          </div>

          <fieldset className="field">
            <legend>What are you making?</legend>
            <div className="opts">
              {makingOptions.map((o) => (
                <label key={o} className="opt">
                  <input type="checkbox" checked={making.includes(o)} onChange={() => toggle(o)} />
                  <span>{o}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field">
            <legend>Where are you at?</legend>
            <div className="opts">
              {stageOptions.map((o) => (
                <label key={o} className="opt">
                  <input type="radio" name="stage" checked={stage === o} onChange={() => setStage(o)} />
                  <span>{o}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field">
            <legend>Roughly how many pieces?</legend>
            <div className="opts">
              {quantityOptions.map((o) => (
                <label key={o} className="opt">
                  <input type="radio" name="qty" checked={qty === o} onChange={() => setQty(o)} />
                  <span>{o}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span>Anything else?</span>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Fabrics, colours, deadlines, references…" />
          </label>

          <button type="submit" className="btn btn--solid btn--wide">
            <span className="btn__label">
              <WhatsAppIcon /> Send docket on WhatsApp
            </span>
            <span className="btn__icon">
              <Arrow dir="ne" />
            </span>
          </button>
          <p className="form__alt">
            Prefer to talk? Call <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          </p>
        </form>

        <aside className="docket" aria-label="Preview of your message">
          <div className="docket__head">
            <p>Production docket</p>
            <p>No. {no}</p>
          </div>
          <dl className="docket__rows">
            <dt>Client</dt>
            <dd>{name || "—"}</dd>
            <dt>Brand</dt>
            <dd>{brand || "—"}</dd>
            <dt>Making</dt>
            <dd>{making.length ? making.join(", ") : "—"}</dd>
            <dt>Stage</dt>
            <dd>{stage || "—"}</dd>
            <dt>Qty</dt>
            <dd>{qty || "—"}</dd>
            <dt>Notes</dt>
            <dd>{notes || "—"}</dd>
          </dl>
          <div className="docket__foot">
            <span>iCreate Studios</span>
            <span>Ojuelegba · Lagos</span>
          </div>
          <div className="docket__barcode" aria-hidden="true" />
        </aside>
      </div>
    </section>
  );
}
