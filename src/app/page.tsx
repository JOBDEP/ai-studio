import Link from "next/link";
import { BROADBAND_DEALS, SIM_DEALS, contractLabel, dataLabel, formatGbp } from "@/lib/deals";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";

const cheapestSim = Math.min(...SIM_DEALS.map((d) => d.monthlyPrice));
const cheapestBb = Math.min(...BROADBAND_DEALS.map((d) => d.monthlyPrice));
const topSims = [...SIM_DEALS].sort((a, b) => a.monthlyPrice - b.monthlyPrice).slice(0, 3);
const topBb = [...BROADBAND_DEALS].sort((a, b) => a.monthlyPrice / a.avgSpeedMbps - b.monthlyPrice / b.avgSpeedMbps).slice(0, 3);

const CATEGORIES = [
  { href: "/sim-only", icon: "📱", title: "SIM-only", blurb: "Keep your phone, pay less", from: cheapestSim },
  { href: "/broadband", icon: "📶", title: "Broadband", blurb: "Fibre & full fibre deals", from: cheapestBb },
];

const PROMISES = [
  { title: "Total cost, up front", text: "We show what you'll pay over the whole contract, including setup fees, not just a teaser monthly price." },
  { title: "Price rises, in plain sight", text: "Every broadband deal shows its yearly price rise next to the price, so there are no surprises in April." },
  { title: "Sorted by price, never by commission", text: "Results are ordered by what's best for you. What we earn never changes the order." },
];

export default function Home() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-5 pt-14 pb-24">
          <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
            Free, honest comparison
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">
            Stop overpaying for your phone and <span className="text-accent">broadband.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/75">{SITE.tagline} Switching takes minutes, and you keep your number.</p>

          <p className="mt-10 mb-3 text-sm font-bold text-white/80">What do you want to compare?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            {CATEGORIES.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group rounded-2xl p-5 bg-white text-ink ring-4 ring-transparent hover:ring-accent transition"
              >
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{c.icon}</span>
                  <span className="text-xs font-bold text-muted">
                    from <span className="text-ink text-base">{formatGbp(c.from)}</span>/mo
                  </span>
                </div>
                <p className="mt-3 text-xl font-extrabold">{c.title}</p>
                <p className="text-sm text-muted">{c.blurb}</p>
                <p className="mt-3 text-sm font-bold text-brand group-hover:underline">Compare deals →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 -mt-10">
        <div className="grid gap-4 md:grid-cols-3">
          {PROMISES.map((p) => (
            <div key={p.title} className="rounded-3xl bg-white shadow-card p-6">
              <p className="text-2xl">✓</p>
              <p className="mt-2 text-lg font-extrabold">{p.title}</p>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pt-16 grid gap-6 lg:grid-cols-2">
        <DealPreview
          title="Cheapest SIM-only deals"
          href="/sim-only"
          rows={topSims.map((d) => ({ id: d.id, name: d.provider, detail: `${dataLabel(d.dataGb)} · ${contractLabel(d.contractMonths)}`, price: formatGbp(d.monthlyPrice) }))}
        />
        <DealPreview
          title="Best value broadband (£ per Mbps)"
          href="/broadband"
          rows={topBb.map((d) => ({ id: d.id, name: `${d.provider} ${d.name}`, detail: `${d.avgSpeedMbps}Mbps avg · ${contractLabel(d.contractMonths)}`, price: formatGbp(d.monthlyPrice) }))}
        />
      </section>

      <section className="max-w-6xl mx-auto px-5 pt-16">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Switching in 3 easy steps</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Compare", "Filter by what matters to you and compare up to 3 deals side by side."],
            ["Choose", "Click Get deal to buy direct from the provider. It's the same price as going to them yourself."],
            ["Switch", "Your new provider handles the switch. For mobile, text PAC to 65075 to keep your number."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-3xl bg-white border-2 border-line p-6">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-accent text-navy font-extrabold">{i + 1}</span>
              <p className="mt-3 text-lg font-extrabold">{t}</p>
              <p className="text-sm text-muted mt-1">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-6xl mx-auto px-5 pt-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Helpful guides</h2>
          <Link href="/guides" className="text-sm font-bold text-brand hover:underline">All guides →</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="rounded-3xl bg-white shadow-card p-5 hover:-translate-y-0.5 transition">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand">{g.category}</p>
              <p className="mt-2 font-extrabold leading-snug">{g.title}</p>
              <p className="mt-2 text-xs text-muted">{g.readMins} min read</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function DealPreview({ title, href, rows }: { title: string; href: string; rows: { id: string; name: string; detail: string; price: string }[] }) {
  return (
    <div className="rounded-3xl bg-white shadow-card p-6">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-xl font-extrabold">{title}</h2>
        <Link href={href} className="text-sm font-bold text-brand hover:underline whitespace-nowrap">See all →</Link>
      </div>
      <ul className="mt-4 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.id} className="py-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-bold">{r.name}</p>
              <p className="text-xs text-muted font-semibold">{r.detail}</p>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-lg font-extrabold">{r.price}<span className="text-xs text-muted">/mo</span></p>
              <a href={`/go/${r.id}`} target="_blank" rel="sponsored nofollow noopener" className="rounded-full bg-accent px-4 py-2 text-xs font-extrabold text-navy hover:brightness-95">
                Get deal
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
