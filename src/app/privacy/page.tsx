import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

// NOTE: This is a simple starting point, not legal advice. If you add analytics,
// ad tracking or email sign-ups, update this page (and add a cookie banner where
// UK GDPR / PECR requires one). The ICO website has free guidance.
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" />
      <Prose>
        <p className="text-sm text-muted">Last updated 2026-11-27</p>
        <h2>Who we are</h2>
        <p>
          This website is run by {SITE.owner}. You can contact us at{" "}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
        <h2>What we collect</h2>
        <p>
          We don&apos;t ask you to create an account and we don&apos;t collect your name, address or payment details. If you
          email us, we use your email only to reply.
        </p>
        <h2>Affiliate links and cookies</h2>
        <p>
          When you click a &quot;Get deal&quot; link, you go to the provider&apos;s website through an affiliate network. The
          network and the provider may set cookies to record that you came from us, so we can be paid a
          commission if you buy. Their own privacy policies apply on their sites.
        </p>
        <h2>Your rights</h2>
        <p>
          Under UK data protection law you can ask what personal data we hold about you and ask us to delete it.
          You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).
        </p>
      </Prose>
    </>
  );
}
