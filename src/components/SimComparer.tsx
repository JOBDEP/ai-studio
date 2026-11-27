"use client";

import { useMemo, useState } from "react";
import { SIM_DEALS, SimDeal, contractLabel, dataLabel, formatGbp, totalContractCost } from "@/lib/deals";
import { Badge, Chip, CompareItem, CompareTray, DealLink, FilterGroup } from "@/components/ui";

const DATA_OPTIONS: { label: string; hint: string; min: number | "unl" | null }[] = [
  { label: "Any", hint: "", min: null },
  { label: "5GB+", hint: "Light", min: 5 },
  { label: "30GB+", hint: "Medium", min: 30 },
  { label: "100GB+", hint: "Heavy", min: 100 },
  { label: "Unlimited", hint: "Very heavy", min: "unl" },
];
const CONTRACTS = [
  { label: "Any", v: null },
  { label: "1-month rolling", v: 1 },
  { label: "12 months", v: 12 },
  { label: "24 months", v: 24 },
];
const SORTS = [
  { label: "Lowest monthly price", v: "monthly" },
  { label: "Lowest total cost", v: "total" },
  { label: "Most data", v: "data" },
] as const;

const NETWORKS = Array.from(new Set(SIM_DEALS.map((d) => d.network))).sort();

function gbValue(d: SimDeal) {
  return d.dataGb ?? Infinity;
}

export default function SimComparer({ initialData = null }: { initialData?: number | "unl" | null }) {
  const [minData, setMinData] = useState<number | "unl" | null>(initialData);
  const [contract, setContract] = useState<number | null>(null);
  const [networks, setNetworks] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(30);
  const [sort, setSort] = useState<(typeof SORTS)[number]["v"]>("monthly");
  const [compare, setCompare] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    const list = SIM_DEALS.filter((d) => {
      if (minData === "unl" && d.dataGb !== null) return false;
      if (typeof minData === "number" && gbValue(d) < minData) return false;
      if (contract !== null && d.contractMonths !== contract) return false;
      if (networks.length && !networks.includes(d.network)) return false;
      return d.monthlyPrice <= maxPrice;
    });
    return list.sort((a, b) => {
      if (sort === "data") return gbValue(b) - gbValue(a) || a.monthlyPrice - b.monthlyPrice;
      if (sort === "total")
        return totalContractCost(a.monthlyPrice, a.contractMonths) - totalContractCost(b.monthlyPrice, b.contractMonths);
      return a.monthlyPrice - b.monthlyPrice;
    });
  }, [minData, contract, networks, maxPrice, sort]);

  const cheapest = results.length ? Math.min(...results.map((d) => d.monthlyPrice)) : null;
  const mostData = results.length ? Math.max(...results.map(gbValue)) : null;

  function toggleCompare(id: string) {
    setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? c : [...c, id]));
  }

  const compareItems: CompareItem[] = compare
    .map((id) => SIM_DEALS.find((d) => d.id === id)!)
    .map((d) => ({
      id: d.id,
      title: d.provider,
      subtitle: `${d.network} network`,
      rows: [
        ["Data", dataLabel(d.dataGb)],
        ["Monthly", formatGbp(d.monthlyPrice)],
        ["Contract", contractLabel(d.contractMonths)],
        ["Total cost", d.contractMonths === 1 ? "Cancel any time" : formatGbp(totalContractCost(d.monthlyPrice, d.contractMonths))],
        ["5G", d.fiveG ? "Yes" : "No"],
        ["EU roaming", d.euRoaming ? "Included" : "Extra cost"],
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
        <FilterGroup label="How much data?">
          {DATA_OPTIONS.map((o) => (
            <Chip key={o.label} active={minData === o.min} onClick={() => setMinData(o.min)}>
              {o.label}
            </Chip>
          ))}
        </FilterGroup>
        <p className="-mt-3 text-xs text-muted">
          Not sure?{" "}
          <a href="/guides/how-much-mobile-data-do-i-need" className="text-brand font-bold underline">
            How much data do I need?
          </a>
        </p>
        <FilterGroup label="Contract length">
          {CONTRACTS.map((c) => (
            <Chip key={c.label} active={contract === c.v} onClick={() => setContract(c.v)}>
              {c.label}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="Network">
          {NETWORKS.map((n) => (
            <Chip
              key={n}
              active={networks.includes(n)}
              onClick={() => setNetworks((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]))}
            >
              {n}
            </Chip>
          ))}
        </FilterGroup>
        <div>
          <label htmlFor="maxprice" className="text-xs font-extrabold uppercase tracking-wider text-muted">
            Max monthly price: <span className="text-ink">{formatGbp(maxPrice)}</span>
          </label>
          <input
            id="maxprice"
            type="range"
            min={5}
            max={30}
            step={1}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full mt-2 accent-[#141433]"
          />
        </div>
      </aside>

      <div>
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
            <p className="text-sm text-muted mt-1">Try raising your max price or choosing less data.</p>
          </div>
        )}

        <ul className="space-y-4">
          {results.map((d) => {
            const total = totalContractCost(d.monthlyPrice, d.contractMonths);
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
                  {gbValue(d) === mostData && results.length > 1 && <Badge tone="brand">Most data</Badge>}
                </div>
                <div>
                  <p className="text-lg font-extrabold">{d.provider}</p>
                  <p className="text-xs font-bold text-muted">Uses the {d.network} network</p>
                  <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-muted">
                    {d.fiveG && <li>✓ 5G</li>}
                    <li>{d.euRoaming ? "✓ EU roaming" : "✗ EU roaming extra"}</li>
                    {d.perks.map((p) => <li key={p}>✓ {p}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">Data</p>
                  <p className="text-2xl font-extrabold">{dataLabel(d.dataGb)}</p>
                  <p className="text-xs font-semibold text-muted">{contractLabel(d.contractMonths)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">Monthly</p>
                  <p className="text-2xl font-extrabold">{formatGbp(d.monthlyPrice)}</p>
                  <p className="text-xs font-semibold text-muted">
                    {d.contractMonths === 1 ? "Cancel any time" : `${formatGbp(total)} total`}
                  </p>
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
          Total cost = monthly price × contract length. Mid-contract price rises may apply. Always check the final price with the provider before buying.
        </p>
      </div>

      <CompareTray items={compareItems} onRemove={toggleCompare} onClear={() => setCompare([])} />
    </div>
  );
}
