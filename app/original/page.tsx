import type { Metadata } from "next";
import { EnquiryForm } from "../../components/EnquiryForm";

export const metadata: Metadata = {
  title: "Earlier direction",
  robots: { index: false, follow: false },
};

const services = [
  {
    title: "Home care",
    paragraphs: [
      "Visits at the times you choose: getting up, washing and dressing, meals, the ordinary work of a house, and company for an errand or an outing. Daily home care sits here too.",
      "You set the rhythm. The plan is reviewed with you as life changes, rather than filed and left.",
    ],
  },
  {
    title: "Live-in care",
    paragraphs: [
      "When support has to be there across the day and the night, a care worker can live in your home. You stay with your own kitchen, your visitors and your timings.",
      "Supported living is a different arrangement, usually a tenancy of your own with support alongside it. If that is what you need, say so. It will be offered only once the model is confirmed.",
    ],
  },
  {
    title: "Respite",
    paragraphs: [
      "A break for the family carer, in the home the person already knows. It might be a few hours, a few days, or a longer spell after illness or a stay in hospital.",
      "Round-the-clock cover is agreed only when the nights, the staffing and the registration allow it. It is not assumed.",
    ],
  },
  {
    title: "Night care",
    paragraphs: [
      "Some nights need a person in the house who can be woken. Others need a care worker who stays awake. We talk about which night it actually is before either is offered.",
    ],
  },
  {
    title: "Companionship",
    paragraphs: [
      "Time, more than tasks: conversation, a hobby, the shopping, a club, a place of worship, or a visit to someone you miss. Practical help can come along. The point is not being alone with the week.",
    ],
  },
  {
    title: "Specialist support",
    paragraphs: [
      "The same home, with more attention to a particular life: dementia, Parkinson's, a physical disability, a learning disability, or being at home towards the end of life. The aim is a familiar day.",
      "Clinical tasks, including catheter care and help with medication, are agreed only when We3Care is permitted and equipped to provide them.",
    ],
  },
];

export default function HomePage() {
  return (
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">The day stays yours.</h1>
            <span className="gold-rule" aria-hidden="true" />
            <p className="lede">
              Support at home, arranged around the routine you already keep.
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
          <p className="promise">
            <span>Support</span>
            <span>Empower</span>
            <span>Thrive</span>
          </p>
        </div>
      </section>

      <figure className="day-photo">
        <div className="shell">
          <img
            src="/images/garden.jpg"
            alt="An older woman using a wheelchair trims a small tree on the patio of a brick house."
            width={1800}
            height={1200}
          />
          <figcaption>
            <span className="caption-title">At home, in the garden.</span>
            <span className="caption-note">
              Illustrative photograph. Not a We3Care client, colleague or home.
            </span>
          </figcaption>
        </div>
      </figure>

      <section className="band" id="services" aria-labelledby="services-title">
        <div className="shell">
          <h2 id="services-title">Support for the life at home</h2>
          <p className="intro">
            Six kinds of support, one plan, written around the day you want to
            keep. Open any of them to see what the conversation would cover.
          </p>
          <div className="services">
            {services.map((service) => (
              <details key={service.title}>
                <summary>{service.title}</summary>
                <div className="service-copy">
                  {service.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band begins" id="begins" aria-labelledby="begins-title">
        <div className="shell">
          <h2 id="begins-title">How care begins</h2>
          <ol className="statements">
            <li>Tell us what a good day looks like.</li>
            <li>We say plainly whether we can support it.</li>
            <li>Care starts when the plan, and the permissions, are ready.</li>
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="audiences-title">
        <div className="shell">
          <h2 id="audiences-title">Whoever is asking</h2>
          <div className="audiences">
            <div>
              <h3>For you, or for someone you love</h3>
              <p>
                Start with the shape of the day. What time you get up. Who you
                see. What you would rather keep doing yourself. You do not need
                the right vocabulary for care.
              </p>
            </div>
            <div>
              <h3>For social workers and commissioners</h3>
              <p>
                Use the same enquiry. Tell us who you are and the kind of
                support you want to discuss. Do not send diagnoses, medication
                or a care history through this website.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-layout">
          <div>
            <h2 id="contact-title">Discuss your care needs</h2>
            <p className="intro">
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
