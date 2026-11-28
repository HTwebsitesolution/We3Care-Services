import type { Metadata } from "next";
import { EnquiryForm } from "../../components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "A private enquiry for people seeking support, families, social workers and commissioners. The form does not send a message yet.",
  robots: { index: false, follow: false },
};

const roles: Record<string, string> = {
  myself: "Myself",
  family: "A family member or friend",
  "social-worker": "A social worker",
  commissioner: "A commissioner or other professional",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ as?: string }>;
}) {
  const { as } = await searchParams;
  const initialRole = as ? roles[as] ?? "" : "";

  return (
    <main id="content" className="w3-contact">
      <div className="shell w3-contact-grid">
        <div>
          <h1>Discuss your care needs</h1>
          <p className="w3-lede">
            Leave your name and a way for us to reply. There is no account to
            create, and this form is not a place for a medical record. On this
            private preview, nothing you type is sent.
          </p>
          <div className="w3-paths">
            <article>
              <h2>For you</h2>
              <p>
                Tell us about the shape of the day. What time you get up, who
                you see, and what you would rather keep doing yourself.
              </p>
              <a href="/contact?as=myself">I am enquiring for myself</a>
            </article>
            <article>
              <h2>For someone you love</h2>
              <p>
                You do not need the right words for care. A few lines about
                the day, and a way for us to reply, is enough.
              </p>
              <a href="/contact?as=family">I am a family member or friend</a>
            </article>
            <article>
              <h2>For professionals</h2>
              <p>
                Social workers and commissioners use the same form. Tell us
                who you are. Please do not send diagnoses, medication or a
                care history through this website.
              </p>
              <a href="/contact?as=social-worker">I am a social worker</a>
              <a href="/contact?as=commissioner">I am a commissioner</a>
            </article>
          </div>
        </div>
        <EnquiryForm key={initialRole || "blank"} initialRole={initialRole} />
      </div>
    </main>
  );
}
