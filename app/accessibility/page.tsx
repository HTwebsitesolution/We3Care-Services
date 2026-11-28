import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  robots: { index: false, follow: false },
};

export default function AccessibilityPage() {
  return (
    <main id="content" className="shell legal-page">
      <h1>Accessibility</h1>
      <p>
        We3Care is aiming for WCAG 2.2 AA. This page is not a claim that the
        preview already conforms.
      </p>
      <p>
        The pages are built to be read at a large body size, used from the
        keyboard, and understood without colour alone. Motion is limited to a
        short colour change, and it is removed if you have asked your device
        for reduced motion.
      </p>
      <p>
        An easy-read version is not available yet. The pictures are
        illustrations. Each one has a description in the text, and a caption
        that says it is not a We3Care client, colleague or home.
      </p>
      <p>
        Until an email address is published, write about a barrier to: We3Care
        Services Limited, Suite 132, Challenge House, 616 Mitcham Road,
        Croydon, CR0 3AA.
      </p>
    </main>
  );
}
