import { lots, waLink } from "@/content/site";
import { Btn, LotTag } from "./ui";
import { CountUp } from "./CountUp";
import { FrontBack } from "./FrontBack";
import { Reveal } from "./Reveal";

const without = ["Guess at the design", "Pay for a sample", "Spot the problems", "Pay for another sample", "Hope the bulk run is right"];
const withMock = ["See it, photo-real, front and back", "Fix it on screen, for free", "Show it to buyers and pre-sell", "Sample once", "Produce with confidence"];

export function MockupFirst() {
  return (
    <section className="mockup section halftone halftone--light" id="mockup" aria-labelledby="mockup-title">
      <div className="mockup__grid">
        <div className="mockup__copy">
          <LotTag {...lots.mockup} />
          <p className="mockup__save">
            <span>Save up to</span>
            <strong>
              <CountUp value={50} suffix="%" />
            </strong>
          </p>
          <h2 id="mockup-title" className="h3">
            on production costs by getting your mockup design first, whether you are working from a ready-made reference or
            starting from scratch.
          </h2>

          <div className="versus">
            <Reveal className="versus__col">
              <h3>Straight to production</h3>
              <ol>
                {without.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </Reveal>
            <Reveal className="versus__col versus__col--good" delay={120}>
              <h3>Mockup first</h3>
              <ol>
                {withMock.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Btn href={waLink("Hi iCreate, I'd like a mockup design for my clothing brand.")} variant="ink" external>
            Get a mockup quote
          </Btn>
        </div>

        <FrontBack />
      </div>
    </section>
  );
}
