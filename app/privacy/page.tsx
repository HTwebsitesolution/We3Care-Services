import type { Metadata } from "next";
import { WhatsAppLink } from "../../components/WhatsAppLink";
import { email, emailHref, phoneDisplay, phoneHref } from "../../lib/contact";

export const metadata: Metadata = {
  title: "Privacy",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main id="content" className="shell legal-page">
      <h1>Privacy</h1>
      <p>
        This notice explains how We3Care Services Limited handles information
        on this website. For a privacy question, email{" "}
        <a href={emailHref}>{email}</a>.
      </p>
      <p>
        The enquiry form on this website does not send messages. What you type
        stays in your browser. To contact We3Care, email{" "}
        <a href={emailHref}>{email}</a>, call <a href={phoneHref}>{phoneDisplay}</a>, or{" "}
        <WhatsAppLink>message us on WhatsApp</WhatsAppLink>. A WhatsApp message
        leaves this website, and WhatsApp then handles that conversation.
      </p>
      <p>
        If you use the form, it asks only for a name, a way to reply, who is
        enquiring, an optional town, and a short note. Please do not include
        diagnoses, medication or a care history.
      </p>
      <p>
        This website does not use advertising trackers, analytics cookies or a
        sign-in. The registered office is Suite 132, Challenge House, 616
        Mitcham Road, Croydon, CR0 3AA.
      </p>
    </main>
  );
}
