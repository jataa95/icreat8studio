import Image from "next/image";
import { lots, site } from "@/content/site";
import { LotTag, Reg } from "./ui";
import { LoopVideo } from "./LoopVideo";
import { Reveal } from "./Reveal";

const stickers = ["Shipments", "Embellish", "Factory", "Reviews", "Create", "We made it"];

export function Proof() {
  return (
    <section className="proof section section--accent" id="made" aria-labelledby="proof-title">
      <div className="section__head section__head--split">
        <div>
          <LotTag {...lots.proof} />
          <h2 id="proof-title" className="h2">
            Off our floor, <em>on their backs.</em>
          </h2>
        </div>
        <div>
          <p className="section__lede">
            A recent run: garment-dyed raglan tees with tonal seams and an embroidered chest mark, from first stitch to the shoot,
            all in-house.
          </p>
          <ul className="stickers" aria-label="Follow along on Instagram">
            {stickers.map((s, i) => (
              <li key={s} style={{ rotate: `${[-4, 3, -2, 5, -3, 2][i]}deg` }}>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bento">
        <Reveal as="figure" className="bento__a">
          <Reg />
          <LoopVideo src="/video/production.mp4" poster="/video/production.webp" label="Close-up of finished pink tees with embroidered chest logo" />
          <figcaption>
            <span>Fig. 01</span> Fresh off the line
          </figcaption>
        </Reveal>
        <Reveal as="figure" className="bento__b" delay={80}>
          <Image src="/shoot/pink-tee-portrait.webp" alt="Model in the pink raglan tee and a distressed brown cap" fill sizes="(max-width: 800px) 46vw, 25vw" />
          <figcaption>
            <span>Fig. 02</span> The fit
          </figcaption>
        </Reveal>
        <Reveal as="figure" className="bento__c" delay={160}>
          <Image src="/shoot/pink-tee-detail.webp" alt="Close-up of the raglan seams and garment-dyed fabric" fill sizes="(max-width: 800px) 46vw, 25vw" />
          <figcaption>
            <span>Fig. 03</span> Raglan seams, tonal stitch
          </figcaption>
        </Reveal>
        <Reveal as="figure" className="bento__d" delay={80}>
          <LoopVideo src="/video/studio.mp4" poster="/video/studio.webp" label="A client at the iCreate studio in front of the logo wall" />
          <figcaption>
            <span>Fig. 04</span> At the studio
          </figcaption>
        </Reveal>
        <Reveal as="figure" className="bento__e" delay={160}>
          <Image src="/shoot/pink-tee-profile.webp" alt="Side profile of the fitted pink tee" fill sizes="(max-width: 800px) 46vw, 25vw" />
          <figcaption>
            <span>Fig. 05</span> Side profile
          </figcaption>
        </Reveal>
        <Reveal as="figure" className="bento__f" delay={240}>
          <Image src="/shoot/pink-tee-back.webp" alt="Back of the pink tee showing the centre-back seam" fill sizes="(max-width: 800px) 46vw, 25vw" />
          <figcaption>
            <span>Fig. 06</span> Centre-back seam
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}
