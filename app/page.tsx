import { EnquiryForm } from "../components/EnquiryForm";

export default function HomePage() {
  return (
    <main id="content">
      <section className="d2-hero" aria-labelledby="hero-title">
        <div className="d2-hero-copy">
          <h1 id="hero-title">
            <span>Your life.</span>
            <span>Your choices.</span>
            <span className="d2-hero-resolve">Care that respects both.</span>
          </h1>
          <span className="gold-rule" aria-hidden="true" />
          <p className="d2-lede">
            Support at home for the day you already have, arranged with you.
          </p>
          <div className="actions">
            <a className="button" href="#contact">
              Discuss your care needs
            </a>
            <a className="text-action" href="#services">
              Explore our services
            </a>
          </div>
        </div>
        <figure className="d2-hero-photo">
          <img
            src="/images/hero.jpg"
            alt="In a home kitchen, a younger woman passes a bowl to an older woman seated at the table."
            width={1800}
            height={1200}
          />
          <figcaption>Illustrative photograph. Not a We3Care client, colleague or home.</figcaption>
        </figure>
      </section>

      <section className="d2-section" id="services" aria-labelledby="services-title">
        <div className="shell">
          <h2 id="services-title">Support shaped around home</h2>
          <p className="d2-intro">
            Visiting care, someone living in, nights, respite, companionship,
            and specialist support. Each one starts from the life already
            there.
          </p>
        </div>

        <article className="d2-feature shell">
          <figure>
            <img
              src="/images/home-care.jpg"
              alt="An older man cooks at his own stove, with tomatoes cut on the board."
              width={1600}
              height={2400}
            />
          </figure>
          <div className="d2-feature-copy">
            <h3>Home care</h3>
            <p>
              Visits at the times you choose: getting up, washing and dressing,
              meals, the house, and company for an errand or an outing. Daily
              home care sits here. You set the rhythm, and the plan is
              reviewed with you as life changes.
            </p>
            <a href="#contact">Talk about home care</a>
          </div>
        </article>

        <div className="d2-pair shell">
          <article className="d2-live">
            <h3>Live-in care</h3>
            <p>
              When support has to be there across the day and the night, a
              care worker can live in your home. You keep your kitchen, your
              visitors and your timings.
            </p>
            <p>
              Supported living is different: usually your own tenancy, with
              support alongside it. Say if that is what you need. It will be
              offered only once the model is confirmed.
            </p>
            <a href="#contact">Talk about live-in care</a>
          </article>
          <article className="d2-night">
            <h3>Night care</h3>
            <p>
              Some nights need a person in the house who can be woken. Others
              need a care worker who stays awake. We talk about which night it
              actually is before either is offered.
            </p>
            <a href="#contact">Talk about night care</a>
          </article>
        </div>

        <article className="d2-respite">
          <div className="shell">
            <h3>Respite</h3>
            <p>
              A break for the family carer, in the home the person already
              knows. A few hours, a few days, or a longer spell after illness
              or hospital. Round-the-clock cover is agreed only when the
              nights, the staffing and the registration allow it.
            </p>
            <a href="#contact">Talk about respite</a>
          </div>
        </article>

        <article className="d2-feature d2-feature-flip shell">
          <div className="d2-feature-copy">
            <h3>Companionship</h3>
            <p>
              Time, more than tasks: conversation, a hobby, the shopping, a
              club, a place of worship, or a visit to someone you miss.
              Practical help can come along. The point is not being alone with
              the week.
            </p>
            <a href="#contact">Talk about companionship</a>
          </div>
          <figure>
            <img
              src="/images/companionship.jpg"
              alt="Two women sit close together, sharing one book."
              width={1800}
              height={2700}
            />
          </figure>
        </article>

        <article className="d2-specialist">
          <div className="shell d2-specialist-copy">
            <h3>Specialist support</h3>
            <p>
              The same home, with more attention to a particular life. The aim
              is a familiar day. Clinical tasks, including catheter care and
              help with medication, are agreed only when We3Care is permitted
              and equipped to provide them.
            </p>
          </div>
          <ul className="d2-lives shell" aria-label="Lives this support can be shaped around">
            <li>Dementia</li>
            <li>Parkinson’s</li>
            <li>A physical disability</li>
            <li>A learning disability</li>
            <li>Being at home towards the end of life</li>
          </ul>
          <figure className="shell d2-garden">
            <img
              src="/images/garden.jpg"
              alt="An older woman using a wheelchair trims a small tree on the patio of a brick house."
              width={1800}
              height={1200}
            />
            <figcaption>
              At home, in the garden. Illustrative photograph, not a We3Care
              client or home.
            </figcaption>
          </figure>
        </article>
      </section>

      <section className="d2-journey" id="begins" aria-labelledby="begins-title">
        <div className="shell">
          <h2 id="begins-title">How care begins</h2>
          <p className="d2-intro">
            A conversation first. No medical record on this website, and no
            promise of a time we have not confirmed.
          </p>
          <ol>
            <li>
              <span>1</span>
              Tell us what a good day looks like.
            </li>
            <li>
              <span>2</span>
              We say plainly whether we can support it.
            </li>
            <li>
              <span>3</span>
              Care starts when the plan, and the permissions, are ready.
            </li>
          </ol>
        </div>
      </section>

      <section className="d2-audiences" aria-labelledby="audiences-title">
        <div className="shell d2-audiences-grid">
          <div>
            <h2 id="audiences-title">For you, or for someone you love</h2>
            <p>
              Start with the shape of the day. What time you get up. Who you
              see. What you would rather keep doing yourself. You do not need
              the right vocabulary for care.
            </p>
          </div>
          <aside>
            <h3>For social workers and commissioners</h3>
            <p>
              Use the same enquiry. Tell us who you are and the kind of
              support you want to discuss. Do not send diagnoses, medication
              or a care history through this website.
            </p>
            <a href="#contact">Make a professional enquiry</a>
          </aside>
        </div>
      </section>

      <section className="d2-contact" id="contact" aria-labelledby="contact-title">
        <div className="shell d2-contact-grid">
          <div>
            <h2 id="contact-title">
              Discuss your
              <br />
              care needs
            </h2>
            <p>
              Leave your own contact details. There is no account to create,
              and this form is not a place for a medical record.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
