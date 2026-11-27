import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "About us", alternates: { canonical: "/about" } };

// TIP: Brands reviewing your affiliate application read this page. Make it
// personal: who you are, why you started the site, and how you check deals.
export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={`About ${SITE.name}`} />
      <Prose>
        <p>
          {SITE.name} helps people in the UK find cheaper SIM-only and broadband deals, and explains switching in
          plain English.
        </p>
        <h2>Why we started</h2>
        <p>
          Too many people stay on expensive out-of-contract deals because comparing is confusing. Monthly prices
          hide setup fees and yearly price rises. We built {SITE.name} to show the full picture, simply.
        </p>
        <h2>How we compare deals</h2>
        <ul>
          <li>We show the total cost over the whole contract, not just the monthly price.</li>
          <li>We show in-contract price rises next to each broadband deal.</li>
          <li>Results are sorted by price, speed or data. Never by how much we earn.</li>
          <li>We re-check prices regularly and show the date each price was last checked.</li>
        </ul>
        <h2>Who runs this site</h2>
        <p>{SITE.owner}, based in the {SITE.country}.</p>
      </Prose>
    </>
  );
}
