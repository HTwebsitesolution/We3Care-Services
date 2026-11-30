import Link from "next/link";
import { BrandFigure } from "../components/BrandFigure";
import { RespiteMedia } from "../components/RespiteMedia";
import { EnquiryForm } from "../components/EnquiryForm";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { brand } from "../lib/brand";
import { areas, emailHref, phoneDisplay, phoneHref } from "../lib/contact";

const scenes = [
  { href: "/services/home-care", label: "Home care", image: brand["everyday-independence"], crop: "center 32%" },
  { href: "/services/companionship", label: "Companionship", image: brand.companionship, crop: "center 42%" },
  { href: "/services/specialist-support", label: "Specialist support", image: brand["independent-living"], crop: "28% center" },
  { href: "/how-care-begins", label: "How care begins", image: brand["planning-together"], crop: "center 35%" },
] as const;

export default function HomePage() {
  return (
    <main id="content">
      <section className="w3-hero" aria-labelledby="hero-title">
        <div className="shell w3-hero-stage">
          <div className="w3-hero-copy">
            <p className="w3-place">{areas}</p>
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
              <Link className="w3-button w3-button-quiet" href="/services">
                Explore our services
              </Link>
            </div>
          </div>
          <BrandFigure
            id="human-connection"
            priority
            className="w3-hero-figure"
            sizes="(min-width: 860px) 48vw, 100vw"
            crop="72% 42%"
          />
        </div>
      </section>
      <nav className="shell w3-rail" aria-label="Scenes">
        {scenes.map((scene) => (
          <a key={scene.href} href={scene.href}>
            <img
              src={scene.image.src}
              alt=""
              width={scene.image.width}
              height={scene.image.height}
              style={{ objectPosition: scene.crop }}
            />
            <span>{scene.label}</span>
          </a>
        ))}
      </nav>

      <section className="w3-principles" aria-labelledby="home-principles">
        <div className="shell">
          <h2 id="home-principles">Our promise to you</h2>
          <div className="w3-principle-grid">
            <article>
              <p className="w3-num" aria-hidden="true">I</p>
              <h3>Support</h3>
              <p>
                Help with the day you already live. Getting up, a meal, the
                house, the night, or a break for the person who usually cares.
              </p>
            </article>
            <article>
              <p className="w3-num" aria-hidden="true">II</p>
              <h3>Empower</h3>
              <p>
                You keep the choices. The time you get up, the people you see,
                and the tasks you would rather do yourself stay in the plan.
              </p>
            </article>
            <article>
              <p className="w3-num" aria-hidden="true">III</p>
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
        <div className="shell w3-on-scroll">
          <h2 id="home-services">Care that comes to the home</h2>
          <p className="w3-lede">
            Six kinds of support, and a clear difference between live-in care
            and supported living. Open the one that sounds like the day you
            have in mind.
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
              When support needs to be there through the day and the night, a
              care worker can live in your home. You keep your kitchen, your
              visitors and your own timings.
            </p>
            <p>
              Supported living is different, and We3Care has not confirmed it.
              It usually means your own tenancy, with support alongside the
              home, rather than a care worker living with you.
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
          <RespiteMedia />
          <div className="shell">
            <h3>Respite</h3>
            <p>
              A break for the person who usually cares, in the home that is
              already familiar. It might be a few hours, a few days, or longer
              after illness or a stay in hospital. Care through the night is
              agreed only when We3Care can staff it and is permitted to
              provide it.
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
          <h2 id="special-title">Specialist support, centred on you</h2>
          <p>
            Dementia, Parkinson’s, a physical disability, a learning
            disability, or being at home towards the end of life. The aim is
            still a familiar day. Clinical tasks, including catheter care and
            help with medication, are agreed only when We3Care is permitted
            and equipped to provide them.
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
            <h2 id="begin-title">How care would begin</h2>
            <p>
              We start by listening to the day you want to keep. We then say
              honestly whether we can help. If we can, we agree a plan with
              you and look at it again as life changes. A start date is not
              promised until those arrangements are confirmed.
            </p>
            <ol>
              <li>Tell us what a good day looks like.</li>
              <li>We tell you whether we can provide the support.</li>
              <li>Care starts when the plan is agreed, and when We3Care is permitted to provide it.</li>
            </ol>
            <Link href="/how-care-begins">See how care begins</Link>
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
          <h2 id="audience-title">We&apos;re here to listen</h2>
          <div className="w3-audience-grid">
            <article>
              <h3>For you</h3>
              <p>Tell us about your own day. You do not need a file of notes.</p>
              <Link href="/contact?as=myself">Enquire for myself</Link>
            </article>
            <article>
              <h3>For someone you love</h3>
              <p>A family member or friend can start the conversation. Tell us about the day, not a diagnosis.</p>
              <Link href="/contact?as=family">Enquire as family</Link>
            </article>
            <article>
              <h3>For professionals</h3>
              <p>Social workers and commissioners use the same enquiry. Please do not send a care record through this website.</p>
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
              Call, send a WhatsApp message, or email. There is no account to
              create. This form does not send a message.
            </p>
            <div className="w3-reach">
              <a href={phoneHref}>Call {phoneDisplay}</a>
              <WhatsAppLink>WhatsApp</WhatsAppLink>
              <a href={emailHref}>Email</a>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
