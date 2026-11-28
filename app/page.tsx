import Link from "next/link";
import { BrandFigure } from "../components/BrandFigure";
import { EnquiryForm } from "../components/EnquiryForm";

export default function HomePage() {
  return (
    <main id="content">
      <section className="w3-hero" aria-labelledby="hero-title">
        <BrandFigure
          id="human-connection"
          priority
          className="w3-hero-figure"
          sizes="100vw"
          crop="72% 42%"
        />
        <div className="w3-hero-scrim" aria-hidden="true" />
        <div className="shell w3-hero-copy">
          <h1 id="hero-title">
            Your life.
            <span>Your choices.</span>
            <span className="w3-hero-resolve">Care that respects both.</span>
          </h1>
          <p>Support at home for the day you already have, arranged with you.</p>
          <div className="w3-hero-actions">
            <a className="w3-button" href="#enquiry">
              Discuss your care needs
            </a>
            <Link className="w3-text-link" href="/services">
              Explore our services
            </Link>
          </div>
        </div>
      </section>

      <section className="w3-principles" aria-labelledby="home-principles">
        <div className="shell">
          <h2 id="home-principles">What the name is asking us to do</h2>
          <div className="w3-principle-grid">
            <article>
              <h3>Support</h3>
              <p>
                Help with the day you already live. Getting up, a meal, the
                house, the night, or a break for the person who usually cares.
              </p>
            </article>
            <article>
              <h3>Empower</h3>
              <p>
                You keep the choices. The time you get up, the people you see,
                and the tasks you would rather do yourself stay in the plan.
              </p>
            </article>
            <article>
              <h3>Thrive</h3>
              <p>
                Care is also company. A conversation, a game, a garden, a
                visit, or a week that is not spent alone.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="w3-band" id="services" aria-labelledby="home-services">
        <div className="shell">
          <h2 id="home-services">Care that comes to the home</h2>
          <p className="w3-lede">
            Six kinds of support, plus a clear line between live-in care and
            supported living. Open any of them for the detail.
          </p>
        </div>
        <article className="shell w3-feature">
          <BrandFigure
            id="everyday-independence"
            sizes="(min-width: 860px) 42vw, 100vw"
            crop="center 32%"
          />
          <div>
            <h3>Home care</h3>
            <p>
              Visits at the times you choose: getting up, washing and dressing,
              meals, the house, and company for an errand or an outing. Daily
              home care sits here. You set the rhythm, and the plan is reviewed
              with you as life changes.
            </p>
            <Link href="/services/home-care">Read about home care</Link>
          </div>
        </article>
        <div className="shell w3-pair">
          <article className="w3-live">
            <h3>Live-in care</h3>
            <p>
              When support has to be there across the day and the night, a care
              worker can live in your home. You keep your kitchen, your
              visitors and your timings.
            </p>
            <p>
              Supported living is different, and it is not confirmed. It
              usually means your own tenancy, with support alongside it.
            </p>
            <Link href="/services/live-in-care">Read about live-in care</Link>
          </article>
          <article className="w3-night">
            <h3>Night care</h3>
            <p>
              Some nights need a person in the house who can be woken. Others
              need a care worker who stays awake. We name which night it is
              before either is offered.
            </p>
            <Link href="/services/night-care">Read about night care</Link>
          </article>
        </div>
        <article className="w3-respite">
          <div className="shell">
            <h3>Respite</h3>
            <p>
              A break for the family carer, in the home the person already
              knows. A few hours, a few days, or a longer spell after illness
              or hospital. Care through the night is agreed only when the
              nights, the staffing and the registration allow it.
            </p>
            <Link href="/services/respite-care">Read about respite</Link>
          </div>
        </article>
        <article className="shell w3-feature w3-feature-flip">
          <div>
            <h3>Companionship</h3>
            <p>
              Time, more than tasks: conversation, a hobby, the shopping, a
              club, a place of worship, or a visit to someone you miss. The
              point is not being alone with the week.
            </p>
            <Link href="/services/companionship">Read about companionship</Link>
          </div>
          <BrandFigure
            id="companionship"
            sizes="(min-width: 860px) 42vw, 100vw"
            crop="center 42%"
          />
        </article>
      </section>

      <section className="w3-special" aria-labelledby="special-title">
        <div className="shell w3-special-copy">
          <h2 id="special-title">Particular lives, the same home</h2>
          <p>
            Dementia, Parkinson’s, a physical disability, a learning
            disability, or being at home towards the end of life. The aim is a
            familiar day. Clinical tasks, including catheter care and help with
            medication, are agreed only when We3Care is permitted and equipped
            to provide them.
          </p>
          <Link href="/services/specialist-support">Read about specialist support</Link>
        </div>
        <BrandFigure
          id="independent-living"
          className="shell w3-special-figure"
          sizes="(min-width: 900px) 72rem, 100vw"
          crop="28% center"
        />
      </section>

      <section className="w3-begin" aria-labelledby="begin-title">
        <div className="shell w3-begin-grid">
          <div>
            <h2 id="begin-title">How arranging care would work</h2>
            <p>
              A conversation first. Then a clear answer about whether We3Care
              can help. Then a plan, reviewed as life changes. No time is
              promised, because none has been confirmed.
            </p>
            <ol>
              <li>Tell us what a good day looks like.</li>
              <li>We say plainly whether we can support it.</li>
              <li>Care starts when the plan, and the permissions, are ready.</li>
            </ol>
            <Link href="/how-care-begins">See the full proposed journey</Link>
          </div>
          <BrandFigure
            id="planning-together"
            sizes="(min-width: 860px) 40vw, 100vw"
            crop="center 35%"
          />
        </div>
      </section>

      <section className="w3-audiences" aria-labelledby="audience-title">
        <div className="shell">
          <h2 id="audience-title">Whoever is asking</h2>
          <div className="w3-audience-grid">
            <article>
              <h3>For you</h3>
              <p>Start with the shape of your own day. You do not need a file of notes.</p>
              <Link href="/contact?as=myself">Enquire for myself</Link>
            </article>
            <article>
              <h3>For someone you love</h3>
              <p>A family member or friend can begin the conversation. Bring the day, not a diagnosis.</p>
              <Link href="/contact?as=family">Enquire as family</Link>
            </article>
            <article>
              <h3>For professionals</h3>
              <p>Social workers and commissioners use the same enquiry. Do not send a care record through this site.</p>
              <Link href="/contact?as=social-worker">Make a professional enquiry</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="w3-enquire" aria-labelledby="enquire-title">
        <div className="shell w3-enquire-grid">
          <div>
            <h2 id="enquire-title">Discuss your care needs</h2>
            <p>
              Leave your own contact details. There is no account, and nothing
              you type is transmitted from this preview.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
