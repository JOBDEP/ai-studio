"use client";

import { useMemo, useState } from "react";
import { BROADBAND_DEALS, contractLabel, formatGbp, totalContractCost } from "@/lib/deals";
import { Badge, Chip, CompareItem, CompareTray, DealLink, FilterGroup } from "@/components/ui";

const SPEEDS = [
  { label: "Any", v: 0 },
  { label: "30Mbps+", v: 30 },
  { label: "70Mbps+", v: 70 },
  { label: "150Mbps+", v: 150 },
  { label: "500Mbps+", v: 500 },
];
const CONTRACTS = [
  { label: "Any", v: null },
  { label: "18 months", v: 18 },
  { label: "24 months", v: 24 },
];
const SORTS = [
  { label: "Lowest monthly price", v: "monthly" },
  { label: "Lowest total cost", v: "total" },
  { label: "Fastest", v: "speed" },
] as const;

const PROVIDERS = Array.from(new Set(BROADBAND_DEALS.map((d) => d.provider))).sort();

export default function BroadbandComparer() {
  const [minSpeed, setMinSpeed] = useState(0);
  const [contract, setContract] = useState<number | null>(null);
  const [fullFibreOnly, setFullFibreOnly] = useState(false);
  const [providers, setProviders] = useState<string[]>([]);
  const [sort, setSort] = useState<(typeof SORTS)[number]["v"]>("monthly");
  const [compare, setCompare] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    const list = BROADBAND_DEALS.filter((d) => {
      if (d.avgSpeedMbps < minSpeed) return false;
      if (contract !== null && d.contractMonths !== contract) return false;
      if (fullFibreOnly && !d.fullFibre) return false;
      return !providers.length || providers.includes(d.provider);
    });
    const total = (d: (typeof list)[number]) => totalContractCost(d.monthlyPrice, d.contractMonths, d.upfrontCost);
    return list.sort((a, b) => {
      if (sort === "speed") return b.avgSpeedMbps - a.avgSpeedMbps;
      if (sort === "total") return total(a) - total(b);
      return a.monthlyPrice - b.monthlyPrice;
    });
  }, [minSpeed, contract, fullFibreOnly, providers, sort]);

  const cheapest = results.length ? Math.min(...results.map((d) => d.monthlyPrice)) : null;
  const fastest = results.length ? Math.max(...results.map((d) => d.avgSpeedMbps)) : null;
  const bestValue = results.length
    ? results.reduce((best, d) => (d.monthlyPrice / d.avgSpeedMbps < best.monthlyPrice / best.avgSpeedMbps ? d : best)).id
    : null;

  function toggleCompare(id: string) {
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? c : [...c, id]));
  }

  const compareItems: CompareItem[] = compare
    .map((id) => BROADBAND_DEALS.find((d) => d.id === id)!)
    .map((d) => ({
      id: d.id,
      title: d.provider,
      subtitle: d.name,
      rows: [
        ["Avg speed", `${d.avgSpeedMbps}Mbps`],
        ["Monthly", formatGbp(d.monthlyPrice)],
        ["Upfront", d.upfrontCost ? formatGbp(d.upfrontCost) : "£0"],
        ["Contract", contractLabel(d.contractMonths)],
        ["Total cost", formatGbp(totalContractCost(d.monthlyPrice, d.contractMonths, d.upfrontCost))],
        ["Price rise", d.priceRise],
        ["Full fibre", d.fullFibre ? "Yes" : "No"],
      ],
    }));

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr] items-start">
      <button
        type="button"
        onClick={() => setShowFilters((v) => !v)}
        aria-expanded={showFilters}
        className="lg:hidden rounded-full bg-white shadow-card px-5 py-3 font-extrabold flex justify-between items-center"
      >
        <span>⚙︎ Filters</span>
        <span className="text-sm text-brand">{showFilters ? "Hide" : "Show"}</span>
      </button>
      <aside className={`${showFilters ? "block" : "hidden"} lg:block rounded-3xl bg-white shadow-card p-5 space-y-6 lg:sticky lg:top-24`}>
        <FilterGroup label="Minimum average speed">
          {SPEEDS.map((s) => (
            <Chip key={s.label} active={minSpeed === s.v} onClick={() => setMinSpeed(s.v)}>
              {s.label}
            </Chip>
          ))}
        </FilterGroup>
        <p className="-mt-3 text-xs text-muted">
          Not sure?{" "}
          <a href="/guides/what-broadband-speed-do-i-need" className="text-brand font-bold underline">
            What speed do I need?
          </a>
        </p>
        <FilterGroup label="Contract length">
          {CONTRACTS.map((c) => (
            <Chip key={c.label} active={contract === c.v} onClick={() => setContract(c.v)}>
              {c.label}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="Type">
          <Chip active={fullFibreOnly} onClick={() => setFullFibreOnly((v) => !v)}>
            Full fibre only
          </Chip>
        </FilterGroup>
        <FilterGroup label="Provider">
          {PROVIDERS.map((p) => (
            <Chip
              key={p}
              active={providers.includes(p)}
              onClick={() => setProviders((s) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p]))}
            >
              {p}
            </Chip>
          ))}
        </FilterGroup>
      </aside>

      <div>
        <div className="rounded-2xl bg-accent/30 border-2 border-accent px-4 py-3 text-sm font-semibold mb-4">
          📍 Speeds and prices depend on your address. The provider will confirm what&apos;s available at your
          postcode before you buy.
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="font-bold">
            {results.length} deal{results.length === 1 ? "" : "s"} found
          </p>
          <label className="text-sm font-semibold text-muted flex items-center gap-2">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-full border-2 border-line bg-white px-3 py-1.5 font-bold text-ink"
            >
              {SORTS.map((s) => (
                <option key={s.v} value={s.v}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>

        {results.length === 0 && (
          <div className="rounded-3xl border-2 border-dashed border-line bg-white p-10 text-center">
            <p className="font-bold">No deals match those filters</p>
            <p className="text-sm text-muted mt-1">Try a lower speed or remove a provider filter.</p>
          </div>
        )}

        <ul className="space-y-4">
          {results.map((d) => {
            const total = totalContractCost(d.monthlyPrice, d.contractMonths, d.upfrontCost);
            const selected = compare.includes(d.id);
            return (
              <li
                key={d.id}
                className={`relative rounded-2xl bg-white border-2 p-5 grid gap-4 md:grid-cols-[1.1fr_1fr_1fr_170px] md:items-center ${
                  selected ? "border-brand" : "border-line"
                }`}
              >
                <div className="absolute -top-3 left-5 flex gap-2">
                  {d.monthlyPrice === cheapest && <Badge tone="green">Cheapest</Badge>}
                  {d.avgSpeedMbps === fastest && results.length > 1 && <Badge tone="brand">Fastest</Badge>}
                  {d.id === bestValue && results.length > 1 && <Badge tone="yellow">Best £ per Mbps</Badge>}
                </div>
                <div>
                  <p className="text-lg font-extrabold">{d.provider}</p>
                  <p className="text-xs font-bold text-muted">{d.name}{d.fullFibre ? " · Full fibre" : ""}</p>
                  <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-muted">
                    {d.perks.map((p) => <li key={p}>✓ {p}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">Average speed</p>
                  <p className="text-2xl font-extrabold">{d.avgSpeedMbps}<span className="text-base">Mbps</span></p>
                  <p className="text-xs font-semibold text-muted">{contractLabel(d.contractMonths)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">Monthly</p>
                  <p className="text-2xl font-extrabold">{formatGbp(d.monthlyPrice)}</p>
                  <p className="text-xs font-semibold text-muted">
                    {d.upfrontCost ? `${formatGbp(d.upfrontCost)} upfront · ` : "£0 upfront · "}
                    {formatGbp(total)} total
                  </p>
                  <p className="text-xs font-bold text-orange-700 mt-1">↑ {d.priceRise}</p>
                </div>
                <div className="space-y-2">
                  <DealLink id={d.id} provider={d.provider} />
                  <label className="flex items-center justify-center gap-2 text-xs font-bold text-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selected}
                      disabled={!selected && compare.length >= 3}
                      onChange={() => toggleCompare(d.id)}
                      className="accent-[#4b3cff]"
                    />
                    Compare
                  </label>
                  <p className="text-center text-[11px] text-muted">Price checked {d.checkedOn}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-muted mt-4">
          Total cost = upfront cost + monthly price × contract length, before any yearly price rises. Always check
          the final price with the provider before buying.
        </p>
      </div>

      <CompareTray items={compareItems} onRemove={toggleCompare} onClear={() => setCompare([])} />
    </div>
  );
}
