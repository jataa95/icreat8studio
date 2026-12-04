import { site } from "@/content/site";
import { Btn, LotTag } from "./ui";
import { LoopVideo } from "./LoopVideo";

const route = ["Sketch", "Mockup", "Sample", "Bulk", "Ship"];

export function Hero() {
  return (
    <section className="hero halftone" id="top" aria-labelledby="hero-title">
      <div className="hero__meta">
        <LotTag no="00" name={site.tagline} tone="light" />
        <p className="hero__where">
          {site.address.line2}
          <br />
          Production in Nigeria &amp; China
        </p>
      </div>

      <div className="hero__grid">
        <div className="hero__copy">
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
            iCreate Studios designs, samples and manufactures clothing for independent brands, with production lines in Nigeria and
            China. More than 100 brands made so far. Yours is next.
          </p>
          <div className="hero__ctas">
            <Btn href="#start">Start your brand</Btn>
            <Btn href="#vault" variant="ghost">
              Browse the design vault
            </Btn>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__oval">
            <LoopVideo src="/video/studio.mp4" poster="/video/studio.webp" label="Inside the iCreate studio in Ojuelegba" />
          </div>
          <div className="hero__badge" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="badge-circle" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
              </defs>
              <text>
                <textPath href="#badge-circle">100+ brands made ✦ Lagos ✦ China ✦ 100+ brands made ✦</textPath>
              </text>
            </svg>
            <strong>
              100<em>+</em>
            </strong>
          </div>
          <p className="hero__caption">
            <span>Fig. A</span> The studio, Ojuelegba
          </p>
        </div>
      </div>

      <ol className="hero__route" aria-label="How a piece gets made">
        {route.map((r, i) => (
          <li key={r}>
            <span>0{i + 1}</span>
            {r}
          </li>
        ))}
      </ol>
    </section>
  );
}
