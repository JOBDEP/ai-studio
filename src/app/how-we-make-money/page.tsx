import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "How we make money", alternates: { canonical: "/how-we-make-money" } };

export default function HowWeMakeMoneyPage() {
  return (
    <>
      <PageHero eyebrow="Transparency" title="How we make money" />
      <Prose>
        <p>{SITE.name} is free to use. Here&apos;s exactly how we pay for it.</p>
        <h2>Affiliate commission</h2>
        <p>
          Some links on our site are affiliate links. If you click one and buy a deal, the provider may pay us a
          commission. You pay exactly the same price as if you went to the provider directly.
        </p>
        <h2>What commission doesn&apos;t change</h2>
        <ul>
          <li>The order of results. Deals are sorted by price, speed or data, as you choose.</li>
          <li>Which deals we show. We include good deals even when we don&apos;t earn from them.</li>
          <li>What we write in our guides.</li>
        </ul>
        <h2>Questions?</h2>
        <p>
          Email us at <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
      </Prose>
    </>
  );
}
