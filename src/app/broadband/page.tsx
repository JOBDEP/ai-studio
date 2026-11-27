import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BroadbandComparer from "@/components/BroadbandComparer";

export const metadata: Metadata = {
  title: "Compare broadband deals",
  description: "Compare UK broadband and full fibre deals by speed, monthly price, total contract cost and price rises.",
  alternates: { canonical: "/broadband" },
};

export default function BroadbandPage() {
  return (
    <>
      <PageHero eyebrow="Broadband deals" title="Compare broadband by real total cost, not just the monthly price">
        See upfront fees, the full contract cost and yearly price rises up front, before you click.
      </PageHero>
      <div className="max-w-6xl mx-auto px-5 -mt-10 pb-24">
        <BroadbandComparer />
      </div>
    </>
  );
}
