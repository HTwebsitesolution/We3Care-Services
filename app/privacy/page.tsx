import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main id="content" className="shell legal-page">
      <h1>Privacy</h1>
      <p>
        This is a private preview of the We3Care Services website. It is not
        the finished privacy notice, and it does not yet name a data
        protection contact.
      </p>
      <p>
        The enquiry form does not send messages. What you type stays in your
        browser until We3Care confirms a secure address and publishes a notice
        that explains why those details are needed, how long they are kept,
        and who to write to.
      </p>
      <p>
        The form asks only for a name, a way to reply, who is enquiring, an
        optional town, and a short note. It asks you not to include diagnoses,
        medication or a care history.
      </p>
      <p>
        This preview does not use advertising trackers, analytics cookies or a
        sign-in. The registered office for We3Care Services Limited is Suite
        132, Challenge House, 616 Mitcham Road, Croydon, CR0 3AA.
      </p>
      <p>
        The pictures are illustrations made for the brand. They are not records
        of real visits, and they are not used to identify a person.
      </p>
    </main>
  );
}
