import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { GUIDES, getGuide } from "@/lib/guides";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = getGuide(params.slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { title: g.title, description: g.description, type: "article" },
  };
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = getGuide(params.slug);
  if (!g) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    dateModified: g.updated,
    publisher: { "@type": "Organization", name: SITE.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={`${g.category} guide · ${g.readMins} min read`} title={g.title}>
        {g.description}
      </PageHero>
      <Prose>
        <p className="text-sm text-muted">Last updated {g.updated}</p>
        {g.sections.map((s) => (
          <section key={s.heading} className="space-y-3">
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            {s.bullets && (
              <ul>
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}
        {g.cta && (
          <div className="pt-4">
            <Link href={g.cta.href} className="!no-underline inline-block rounded-full bg-accent px-6 py-3 !text-navy font-extrabold hover:brightness-95">
              {g.cta.label} →
            </Link>
          </div>
        )}
      </Prose>
    </>
  );
}
