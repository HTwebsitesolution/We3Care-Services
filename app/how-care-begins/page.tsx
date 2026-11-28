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
    text: "You, a family member, or a professional tells us what a good day looks like. You do not need a medical record to start.",
  },
  {
    title: "Understanding the person",
    text: "We listen for what matters, not only for tasks. When the day begins. Who you want to see. What should stay in your own hands.",
  },
  {
    title: "A clear answer",
    text: "We say honestly whether the support you are asking for is something We3Care can provide. If it is not, we say that too.",
  },
  {
    title: "A personalised plan",
    text: "Where we can help, the plan names the support, the home, and the decisions that stay with the person. Care starts only when that plan is agreed and We3Care is permitted to provide it.",
  },
  {
    title: "Reviewing it over time",
    text: "A plan is looked at again as life changes. How often is agreed with you. We do not publish a response time, because none has been confirmed.",
  },
];

export default function HowCareBeginsPage() {
  return (
    <main id="content" className="w3-journey-page">
      <header className="shell">
        <h1>How care begins</h1>
        <p className="w3-lede">
          This is how We3Care proposes to arrange support: a conversation, an
          honest answer, and then a plan if we can help. It is not a promise
          that a care worker can start on a particular date.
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
