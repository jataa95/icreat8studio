import { lots, services } from "@/content/site";
import { LotTag } from "./ui";
import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section className="services section" id="services" aria-labelledby="services-title">
      <div className="section__head">
        <LotTag {...lots.services} />
        <h2 id="services-title" className="h2">
          Everything between <em>the idea</em> and the rail.
        </h2>
        <p className="section__lede">
          One studio for the whole journey. Bring a sketch, a reference or just a name, and leave with a finished, labelled,
          shipped collection.
        </p>
      </div>

      <ul className="tags">
        {services.map((s, i) => (
          <Reveal as="li" key={s.no} className="tag" delay={(i % 3) * 90}>
            <span className="tag__hole" aria-hidden="true" />
            <span className="tag__string" aria-hidden="true" />
            <p className="tag__no">No. {s.no}</p>
            <h3 className="tag__title">{s.title}</h3>
            <p className="tag__body">{s.body}</p>
            <p className="tag__spec">{s.spec}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
