import { ticker } from "@/content/site";

/** Two crossing tapes, like caution tape across a factory door, running in opposite directions. */
export function Ticker() {
  const a = [...ticker, ...ticker];
  const b = ["Designed by iDesign", "Made in Lagos", "Scaled in China", "Your label on it", "We made it"];
  const bb = [...b, ...b, ...b];
  return (
    <div className="tapes" aria-label={`Services: ${ticker.join(", ")}`}>
      <div className="tape tape--accent" aria-hidden="true">
        <div className="tape__track">
          {a.map((x, i) => (
            <span key={i}>
              {x}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>
      <div className="tape tape--ink" aria-hidden="true">
        <div className="tape__track tape__track--rev">
          {bb.map((x, i) => (
            <span key={i}>
              {x}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
