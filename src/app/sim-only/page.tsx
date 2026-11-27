import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SimComparer from "@/components/SimComparer";

export const metadata: Metadata = {
  title: "Compare SIM-only deals",
  description: "Compare SIM-only deals from UK networks by data, price, contract length and total cost.",
  alternates: { canonical: "/sim-only" },
};

export default function SimOnlyPage() {
  return (
    <>
      <PageHero eyebrow="SIM-only deals" title="Find the cheapest SIM for the data you actually use">
        Keep your phone and your number. Filter by data, contract and network, then compare up to 3 deals side
        by side.
      </PageHero>
      <div className="max-w-6xl mx-auto px-5 -mt-10 pb-24">
        <SimComparer />
      </div>
    </>
  );
}
