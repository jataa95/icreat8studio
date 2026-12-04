import { lots, numbers, site, waLink } from "@/content/site";
import { Btn, LotTag, Reg } from "./ui";
import { LoopVideo } from "./LoopVideo";
import { CountUp } from "./CountUp";

export function Studio() {
  return (
    <section className="studio section section--ink halftone" id="studio" aria-labelledby="studio-title">
      <div className="studio__grid">
        <figure className="studio__film">
          <Reg />
          <LoopVideo src="/video/montage.mp4" poster="/video/montage.webp" label="The team styling and shooting clients at the iCreate studio" />
          <figcaption>
            <span>Fig. C</span> Behind the scenes
          </figcaption>
        </figure>

        <div className="studio__copy">
          <LotTag {...lots.studio} tone="light" />
          <h2 id="studio-title" className="h2">
            Come see it <em>being made.</em>
          </h2>
          <p className="section__lede">
            Bring your references, touch the fabrics and talk it through with the team. Send a message before you come so the
            right person is in.
          </p>

          <address className="studio__address">
            <span className="studio__k">Studio</span>
            <span>
              {site.address.line1}
              <br />
              {site.address.line2}, {site.address.country}
            </span>
            <span className="studio__k">Call / WhatsApp</span>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <span className="studio__k">Instagram</span>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              @{site.handle}
            </a>
          </address>

          <div className="studio__ctas">
            <Btn href={site.address.maps} external>
              Get directions
            </Btn>
            <Btn href={waLink("Hi iCreate, I'd like to visit the studio. When is a good time?")} variant="ghost" external>
              Book a visit
            </Btn>
          </div>
        </div>
      </div>

      <ul className="numbers">
        {numbers.map((n) => (
          <li key={n.label}>
            <strong>
              <CountUp value={n.value} suffix={n.suffix} />
            </strong>
            <span>{n.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
