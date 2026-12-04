import { site } from "@/content/site";
import { Arrow, Btn } from "./ui";
import { LoopVideo } from "./LoopVideo";

const proof = [
  { k: "100+", v: "Brands manufactured for" },
  { k: "NG · CN", v: "Production in Lagos and China" },
  { k: "6 in 1", v: "Design, sample, make, finish, ship" },
];

/**
 * Read order: eyebrow → headline → lede → one primary action (the secondary is a
 * quiet text link) → proof strip. The on-set clip fills the right of the screen
 * on desktop and sits behind the copy on phones.
 */
export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media">
        <LoopVideo src="/video/shoot.mp4" poster="/video/shoot.webp" label="Two models on set in fitted pink tanks made by iCreate" />
        <p className="hero__fig">
          <span>Fig. A</span> On set, latest run
        </p>
      </div>

      <div className="hero__body">
        <p className="hero__eyebrow">
          <i aria-hidden="true" />
          {site.tagline} <span>— {site.address.line2}</span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="line">
            <span>From sketch</span>
          </span>
          <span className="line">
            <span>
              to <em>shipment</em>.
            </span>
          </span>
        </h1>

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
