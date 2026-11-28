import type { Metadata } from "next";
import Link from "next/link";
import { BrandFigure } from "../../components/BrandFigure";
import { services } from "../../lib/services";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Home care, live-in care, respite, nights, companionship and specialist support. Supported living is explained separately and is not yet confirmed.",
  robots: { index: false, follow: false },
};

export default function ServicesPage() {
  return (
    <main id="content" className="w3-index">
      <header className="shell w3-index-head">
        <h1>Support shaped around home</h1>
        <p className="w3-lede">
          Home care, live-in care, nights, respite, companionship and
          specialist support. Each one starts from the life already being
          lived. Supported living is listed separately, because it is often
          confused with live-in care, and it is not confirmed.
        </p>
      </header>
      <BrandFigure
        id="independent-living"
        className="shell w3-index-figure"
        sizes="(min-width: 900px) 72rem, 100vw"
        crop="30% center"
      />
      <ol className="shell w3-index-list">
        {services.map((service, index) => (
          <li key={service.slug}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>
                <Link href={`/services/${service.slug}`}>{service.nav}</Link>
              </h2>
              <p>{service.lede}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="shell w3-index-close">
        <Link className="w3-button" href="/contact">
          Discuss your care needs
        </Link>
      </p>
    </main>
  );
}
