import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides",
  description: "Plain-English guides to switching mobile and broadband, keeping your number, and choosing the right deal.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <PageHero eyebrow="Guides" title="Plain-English help with switching">
        No jargon. Just what you need to know to pick the right deal and switch without the hassle.
      </PageHero>
      <div className="max-w-6xl mx-auto px-5 -mt-10 grid gap-4 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="rounded-3xl bg-white shadow-card p-6 hover:-translate-y-0.5 transition">
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand">{g.category} · {g.readMins} min read</p>
            <p className="mt-2 text-xl font-extrabold leading-snug">{g.title}</p>
            <p className="mt-2 text-sm text-muted">{g.description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
