import type { Metadata } from "next";
import Link from "next/link";
import { BrandFigure } from "../../components/BrandFigure";

export const metadata: Metadata = {
  title: "How care begins",
  description:
    "The proposed way We3Care arranges support, from a first conversation to a plan that is reviewed.",
  robots: { index: false, follow: false },
};

const steps = [
  {
    title: "An initial conversation",
    text: "You, a family member, or a professional tells us what a good day looks like. No medical record is needed to start.",
  },
  {
    title: "Understanding the person",
    text: "We listen for preferences as well as tasks. What time the day begins. Who matters. What should stay in the person’s own hands.",
  },
  {
    title: "Saying whether we can help",
    text: "We say plainly if the support being asked for is something We3Care can provide. If it is not, we say that too.",
  },
  {
    title: "A personalised plan",
    text: "Where support can go ahead, the plan names the help, the home, and the decisions that stay with the person. Permissions and registration have to be in place first.",
  },
  {
    title: "Reviewing it over time",
    text: "A plan is not filed and forgotten. It is looked at again as life changes. How often is agreed in the plan. It is not a published response time.",
  },
];

export default function HowCareBeginsPage() {
  return (
    <main id="content" className="w3-journey-page">
      <header className="shell">
        <h1>How care begins</h1>
        <p className="w3-lede">
          This is the way We3Care proposes to arrange support. It is a
          conversation, then a judgement, then a plan. It is not a promise of
          a time, a vacancy, or a worker already on the way.
        </p>
      </header>
      <BrandFigure
        id="planning-together"
        className="shell w3-journey-figure"
        sizes="(min-width: 900px) 72rem, 100vw"
        crop="center 40%"
      />
      <ol className="shell w3-steps">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span>{index + 1}</span>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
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
