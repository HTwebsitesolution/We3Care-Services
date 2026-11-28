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
        <h1>Care that starts with the person</h1>
        <p className="w3-lede">
          We3Care supports adults at home without taking the day away from
          them. The promise is practical help, room to choose, and a life that
          still has company in it.
        </p>
      </header>
      <div className="shell w3-about-grid">
        <div className="w3-prose">
          <p>
            We3Care supports people at home in Croydon, Merton and Sutton.
            The care we are preparing includes home care, live-in care,
            respite, night care, companionship and specialist support. The
            company facts beside this page come from Companies House. They
            are not a care licence, a rating, or a history of visits.
          </p>
          <p>
            Personal care in England is regulated. Care Quality Commission
            registration is in progress. Until that registration is complete,
            these pages describe the support We3Care intends to offer.
          </p>
          <p>
            Testimonials will be added when we have permission to publish
            them. Staff profiles are not included yet. Prices are confirmed
            when you call or enquire.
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
          <h2 id="principles-title">Our promise to you</h2>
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
