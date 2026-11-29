"use client";

import { usePathname } from "next/navigation";
import { WhatsAppLink } from "./WhatsAppLink";
import { areas, email, emailHref, phoneDisplay, phoneHref } from "../lib/contact";
import { services } from "../lib/services";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/original")) {
    return (
      <footer className="site-footer">
        <div className="shell footer-grid">
          <img
            className="footer-logo"
            src="/logo-full.png"
            alt="We3Care Services. Support, empower, thrive."
            width={1600}
            height={1223}
          />
          <div className="footer-meta">
            <p>
              We3Care Services Limited
              <br />
              Suite 132, Challenge House, 616 Mitcham Road, Croydon, CR0 3AA
              <br />
              Company number 17554343. Registered in England and Wales.
            </p>
            <p>
              Personal care is regulated in England. Care Quality Commission
              registration is in progress.
            </p>
            <p>
              Photographs via{" "}
              <a href="https://www.pexels.com/license/">Pexels</a>: cottonbro
              studio, Mike Jones, and the Centre for Ageing Better.
            </p>
            <nav className="footer-links" aria-label="Footer">
              <a href="/privacy">Privacy</a>
              <a href="/accessibility">Accessibility</a>
              <a href="/original#contact">Contact</a>
            </nav>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="w3-footer">
      <div className="shell w3-footer-grid">
        <img
          className="w3-footer-logo"
          src="/logo-full-ivory.png"
          alt="We3Care Services. Support, empower, thrive."
          width={1600}
          height={1500}
        />
        <div>
          <h2>Company</h2>
          <p>
            We3Care Services Limited
            <br />
            Suite 132, Challenge House, 616 Mitcham Road, Croydon, CR0 3AA
            <br />
            Company number 17554343. Registered in England and Wales.
            Incorporated 31 October 2026.
          </p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <a href="/services">All services</a>
          {services.map((service) => (
            <a key={service.slug} href={`/services/${service.slug}`}>
              {service.nav}
            </a>
          ))}
        </nav>
        <nav aria-label="Useful links">
          <h2>Useful links</h2>
          <a href="/about">About</a>
          <a href="/how-care-begins">How care begins</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy</a>
          <a href="/accessibility">Accessibility</a>
        </nav>
        <div className="w3-footer-notes">
          <div>
            <h2>Registration</h2>
            <p>
              Personal care is regulated in England. Care Quality Commission
              registration is in progress. We3Care is arranging support in {areas}.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              <a href={phoneHref}>{phoneDisplay}</a>
              <br />
              <WhatsAppLink />
              <br />
              <a href={emailHref}>{email}</a>
              <br />
              Prices: call for enquiries.
            </p>
          </div>
        </div>
      </div>
      <div className="shell">
        <p className="w3-legal">
          © 2026 We3Care Services. All rights reserved. Website by{" "}
          <a href="https://htwebsolution.com" rel="noopener noreferrer">
            HT Web Solution
          </a>
        </p>
      </div>
    </footer>
  );
}
