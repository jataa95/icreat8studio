import { nav, site, waLink } from "@/content/site";
import { Arrow } from "./ui";

export function Footer() {
  return (
    <footer className="footer section--ink">
      <div className="footer__top">
        <p className="footer__pitch">
          Your brand is one <em>message</em> away.
        </p>
        <a className="footer__wa" href={waLink("Hi iCreate, I'd like to start my clothing brand.")} target="_blank" rel="noopener noreferrer">
          Message the studio <Arrow dir="ne" />
        </a>
      </div>

      <div className="footer__cols">
        <div>
          <p className="footer__k">Explore</p>
          <ul>
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#start">Start a brand</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer__k">Contact</p>
          <ul>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram @{site.handle}
              </a>
            </li>
            <li>
              <a href={site.address.maps} target="_blank" rel="noopener noreferrer">
                {site.address.line1}, {site.address.line2}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer__k">Production</p>
          <ul>
            <li>Lagos, Nigeria</li>
            <li>China</li>
            <li>Designs by iDesign</li>
          </ul>
        </div>
        <a className="footer__top-link" href="#top">
          Back to top <Arrow dir="up" />
        </a>
      </div>

      <p className="footer__word" aria-hidden="true">
        ICREATE
      </p>

      <div className="footer__base">
        <p>© {site.name}. Clothing brand manufacturer.</p>
        <p>
          Site by{" "}
          <a href="https://ojdzn.vercel.app" target="_blank" rel="noopener noreferrer">
            oj.dzn
          </a>
        </p>
      </div>
    </footer>
  );
}
