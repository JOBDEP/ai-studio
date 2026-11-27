import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" />
      <Prose>
        <p>
          Spotted a price that&apos;s changed, or have a question about a deal? Email{" "}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> and we&apos;ll reply as soon as we can.
        </p>
        <p>
          For questions about an order, your account or a bill, please contact the provider directly. We
          don&apos;t sell contracts ourselves.
        </p>
        <p>Providers and brands interested in working with us are welcome to email too.</p>
      </Prose>
    </>
  );
}
