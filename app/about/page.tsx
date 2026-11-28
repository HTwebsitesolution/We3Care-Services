import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About We3Care",
  description:
    "We3Care Services Limited is a new care company. This site describes the support it intends to offer.",
  robots: { index: false, follow: false },
};

export default function AboutPage() {
  return (
    <main id="content" className="w3-about">
      <header className="shell w3-about-head">
        <h1>A care company at the start of its work</h1>
        <p className="w3-lede">
          We3Care Services Limited exists to support adults at home without
          taking the day away from them. The promise is support, the power to
          choose, and a life that still has room to thrive.
        </p>
      </header>
      <div className="shell w3-about-grid">
        <div className="w3-prose">
          <p>
            The company was incorporated on 31 October 2026. Company number
            17554343. The registered office is Suite 132, Challenge House, 616
            Mitcham Road, Croydon, CR0 3AA. Those facts are published by
            Companies House. They are not a care licence, a rating, or a
            history of visits.
          </p>
          <p>
            This website is a private preview of the support We3Care intends to
            offer: home care, live-in care, respite, night care, companionship,
            and specialist support for particular lives. Personal care in
            England is regulated. Care Quality Commission registration will be
            published here when it is in place. Until then, nothing on these
            pages should be read as an open, registered service.
          </p>
          <p>
            You will not find testimonials, star ratings, years of experience
            or a list of staff. They have not been supplied, and they will not
            be invented. The people in the pictures are illustrations. A logo
            on a polo shirt in those pictures is part of the drawing.
          </p>
          <p>
            <Link className="w3-button" href="/contact">
              Discuss your care needs
            </Link>
          </p>
        </div>
        <aside className="w3-facts" aria-label="Company facts">
          <p>We3Care Services Limited</p>
          <p>Company 17554343</p>
          <p>Active private limited company</p>
          <p>Incorporated 31 October 2026</p>
          <p>Suite 132, Challenge House, 616 Mitcham Road, Croydon, CR0 3AA</p>
          <p>SIC 86900 is a business classification, not a licence to provide personal care.</p>
        </aside>
      </div>
      <section className="w3-principles" aria-labelledby="principles-title">
        <div className="shell">
          <h2 id="principles-title">Three words, used as a standard</h2>
          <div className="w3-principle-grid">
            <article>
              <h3>Support</h3>
              <p>
                Practical help with the day a person already lives. Visits,
                meals, the house, the night, or a break for the person who
                usually cares.
              </p>
            </article>
            <article>
              <h3>Empower</h3>
              <p>
                The decisions stay with the person. Timings, visitors, and the
                things they would rather keep doing themselves are the plan,
                not the leftovers.
              </p>
            </article>
            <article>
              <h3>Thrive</h3>
              <p>
                Care includes company. A conversation, a game, a garden, a
                club, or simply not being alone with the week.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
