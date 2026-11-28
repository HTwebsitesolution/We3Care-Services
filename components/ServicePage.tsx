import Link from "next/link";
import { BrandFigure } from "./BrandFigure";
import type { Service } from "../lib/services";

export function ServicePage({ service }: { service: Service }) {
  return (
    <main id="content" className="w3-service">
      <header className="shell w3-service-head">
        <p className="w3-kicker">
          <Link href="/services">Our services</Link>
        </p>
        <h1>{service.title}</h1>
        <p className="w3-lede">{service.lede}</p>
      </header>
      {service.image ? (
        <BrandFigure
          id={service.image}
          className="shell w3-service-figure"
          sizes="(min-width: 900px) 72rem, 100vw"
          crop={service.imagePosition}
        />
      ) : null}
      <div className="shell w3-service-grid">
        <div className="w3-prose">
          {service.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="w3-limit">{service.limit}</p>
          <p>
            <Link className="w3-button" href="/contact">
              Discuss your care needs
            </Link>
          </p>
        </div>
        <aside className="w3-covers" aria-labelledby="covers-title">
          <h2 id="covers-title">What we can talk about</h2>
          <ul>
            {service.covers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
      <nav className="shell w3-related" aria-label="Related services">
        {service.related.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
