import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Privacy | Congregation of YHVH",
  description:
    "What the Congregation of YHVH website collects through the contact form, chat assistant and online giving, who sees it, and how to ask us to delete it.",
};

// Keep this in step with what the site actually does: the contact form and
// chat flows email the church inbox (no database), online gifts go through
// Stripe Checkout into the back-office giving records, the chat keeps its
// conversation in the visitor's own browser for 7 days, and there are no
// analytics or advertising cookies.
// Set to the merge date at go-live step L7 (the online-giving text below takes effect then).
const EFFECTIVE = "5 December 2026";

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "What we collect",
    body: (
      <>
        <p>
          <strong>The contact form.</strong> Your name, email address, the subject you choose and
          your message. It is sent by email to our church inbox ({SITE_CONFIG.email}) so we can
          reply. The website itself does not store it.
        </p>
        <p>
          <strong>The chat assistant.</strong> The assistant runs in your browser. Your
          conversation is kept in your own browser for 7 days so you can pick up where you left
          off, and you can clear it at any time by clearing this site&apos;s data. Nothing is sent
          to us unless you finish a request (such as planning a visit or a prayer request) and
          press <em>Send</em>. Then the details you entered are emailed to the same church inbox.
        </p>
        <p>
          <strong>Online gifts: your card.</strong> You type your card only on Stripe&apos;s secure
          page. We never see or store your full card number.
        </p>
        <p>
          <strong>Online gifts: what we keep.</strong> For each gift: the amount, the date, whether
          it is one-time or monthly, the card brand and last 4 digits, and Stripe&apos;s reference
          numbers. We keep your name and email only if you didn&apos;t choose to give anonymously.
        </p>
        <p>
          <strong>Anonymous gifts.</strong> If you tick &ldquo;give anonymously&rdquo;, the gift is
          recorded as a guest gift and is not linked to a giving account, so it won&apos;t appear on a
          year-end giving statement. Stripe still receives the email and cardholder name you enter
          at checkout, and church staff with Stripe access can see them there.
        </p>
        <p>
          <strong>Monthly gifts.</strong> Stripe keeps a customer profile (your name, email and card
          on file) so it can charge you each month. You can cancel any time with the{" "}
          <Link href="/give#give-online" className="underline underline-offset-2 hover:text-yhvh-gold-dark">
            Manage monthly gift
          </Link>{" "}
          link on our Give page, or by emailing {SITE_CONFIG.email}.
        </p>
        <p>
          <strong>Prayer requests</strong> are shared only with the pastor and the board. Please
          leave out medical details or anything you would not want written down.
        </p>
      </>
    ),
  },
  {
    title: "Gifts sent by Zelle",
    body: (
      <>
        <p>Gifts sent by Zelle appear in the church&apos;s own bank records.</p>
        <p>
          The church uses Plaid to read its own bank account for bookkeeping. Plaid shares the
          account&apos;s transactions with the church; it does not give the church anyone&apos;s bank
          password or account number.
        </p>
        <p>
          For each Zelle gift the church keeps the sender&apos;s name, the amount, the date and the
          Zelle confirmation number as a gift record.
        </p>
        <p>
          That information is used only for gift records and giving statements. It is never used for
          mailing lists or outreach.
        </p>
      </>
    ),
  },
  {
    title: "What we don't do",
    body: (
      <p>
        We never sell, rent or trade your information, and we don&apos;t use it for advertising.
        This site has no analytics, advertising or tracking cookies. We use what you send us
        only to answer you and to care for you.
      </p>
    ),
  },
  {
    title: "Services that help run the site",
    body: (
      <>
        <p>
          The site is hosted by Vercel, which keeps short-lived technical logs (such as IP
          addresses) to keep the site running and secure. Messages are delivered through an email
          service provider.
        </p>
        <p>
          Online gifts are processed by Stripe, which handles your card and payment details under
          its own privacy policy (stripe.com/privacy) and sends you its own receipt.
        </p>
        <p>
          The map on our home and contact pages is provided by Google Maps. Teaching thumbnails
          come from YouTube, and a teaching video loads from YouTube only when you press play.
          Those services handle your visit under their own privacy policies.
        </p>
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p>
        Messages stay in our church inbox only as long as we need them to respond to you and
        care for you. Gift records, including gifts that were refunded or disputed, are kept as
        financial records for the period in the church&apos;s records-retention schedule
        (currently 7 years for gift records). We will correct a gift record if it is wrong, but
        we can&apos;t delete it.
      </p>
    ),
  },
  {
    title: "Ask us to delete it",
    body: (
      <p>
        Email{" "}
        <a
          href={`mailto:${SITE_CONFIG.email}?subject=Privacy%20request`}
          className="text-yhvh-gold-dark underline underline-offset-4"
        >
          {SITE_CONFIG.email}
        </a>{" "}
        with the subject &ldquo;Privacy request&rdquo; to see, correct or delete anything you
        have sent us. We will delete it and confirm by email. Records of gifts are the one
        exception: we must keep them as financial records, but we will correct them.
      </p>
    ),
  },
  {
    title: "Children",
    body: (
      <p>
        This website is not meant for children under 13 to send us information. Parents are
        welcome to contact us on their behalf.
      </p>
    ),
  },
  {
    title: "Changes",
    body: (
      <p>
        If this notice changes, we will update it on this page with a new date. Questions? Visit
        our <Link href="/contact" className="text-yhvh-gold-dark underline underline-offset-4">contact page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy" subtitle={`How we handle what you share with us · Effective ${EFFECTIVE}`} />

      <section className="bg-background px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-heading text-2xl text-foreground">{section.title}</h2>
              <span aria-hidden className="mt-3 block h-px w-12 bg-yhvh-gold/50" />
              <div className="mt-4 space-y-4 font-body text-base leading-relaxed text-muted-foreground">
                {section.body}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
