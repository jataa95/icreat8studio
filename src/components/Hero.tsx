import { site } from "@/content/site";
import { Arrow, Btn } from "./ui";
import { LoopVideo } from "./LoopVideo";

const proof = [
  { k: "100+", v: "Brands manufactured for" },
  { k: "NG · CN", v: "Production in Lagos and China" },
  { k: "6 in 1", v: "Design, sample, make, finish, ship" },
];

/**
 * The clip stands in the centre; the headline splits around it, reading from top
 * left ("From sketch") to bottom right ("to shipment."), with both halves
 * overlapping the clip's edges. Under the right half: lede, then one primary
 * action. Proof runs along the bottom. The real <h1> is one sentence for
 * screen readers; the split halves are decorative.
 */
export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">
        From sketch to shipment. {site.name}, {site.tagline.toLowerCase()} in Lagos.
      </h1>

      <div className="hero__stage">
        <div className="hero__side hero__side--l">
          <p className="hero__eyebrow">
            {site.tagline}
            <i aria-hidden="true" />
          </p>
          <p className="hero__big" aria-hidden="true">
            <span className="line">
              <span>From</span>
            </span>
            <span className="line">
              <span>sketch</span>
            </span>
          </p>
          <p className="hero__fig">
            <span>Fig. A</span> On set at the studio, {site.address.line2}
          </p>
        </div>

        <div className="hero__media">
          <LoopVideo src="/video/crew.mp4" poster="/video/crew.webp" label="The iCreate crew on set at the studio in Ojuelegba" />
        </div>

        <div className="hero__side hero__side--r">
          <p className="hero__big" aria-hidden="true">
            <span className="line">
              <span>to</span>
            </span>
            <span className="line">
              <span>
                <em>shipment.</em>
              </span>
            </span>
          </p>
          <p className="hero__lede">
            We design, sample and manufacture clothing for independent brands, so you can launch without owning a factory.
          </p>
          <div className="hero__ctas">
            <Btn href="#start">Start your brand</Btn>
            <a className="hero__link" href="#vault">
              or browse the design vault <Arrow />
            </a>
          </div>
        </div>
      </div>

      <ul className="hero__proof">
        {proof.map((p) => (
          <li key={p.k}>
            <strong>{p.k}</strong>
            <span>{p.v}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
