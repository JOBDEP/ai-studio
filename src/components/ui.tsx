"use client";

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-1.5 text-sm font-bold border-2 transition whitespace-nowrap ${
        active ? "border-navy bg-navy text-white" : "border-line bg-white text-muted hover:border-navy/40"
      }`}
    >
      {children}
    </button>
  );
}

export function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-extrabold uppercase tracking-wider text-muted mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function Badge({ tone, children }: { tone: "green" | "brand" | "yellow"; children: React.ReactNode }) {
  const cls = { green: "bg-accent2 text-navy", brand: "bg-brand text-white", yellow: "bg-accent text-navy" }[tone];
  return <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${cls}`}>{children}</span>;
}

export function DealLink({ id, provider }: { id: string; provider: string }) {
  return (
    <a
      href={`/go/${id}`}
      target="_blank"
      rel="sponsored nofollow noopener"
      className="block w-full text-center rounded-full bg-accent py-3 text-sm font-extrabold text-navy hover:brightness-95 transition"
      aria-label={`Get deal from ${provider} (opens provider site)`}
    >
      Get deal →
    </a>
  );
}

export interface CompareItem {
  id: string;
  title: string;
  subtitle: string;
  rows: [string, string][];
}

export function CompareTray({
  items,
  onRemove,
  onClear,
}: {
  items: CompareItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  if (items.length === 0) return null;
  const labels = items[0].rows.map((r) => r[0]);
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t-2 border-navy shadow-[0_-8px_30px_rgba(20,20,51,0.15)]">
      <details className="max-w-6xl mx-auto px-5 group">
        <summary className="list-none cursor-pointer py-3 flex items-center justify-between gap-3">
          <span className="font-extrabold">
            Comparing {items.length} of 3 <span className="text-muted font-semibold text-sm">· tap to {""}
            <span className="group-open:hidden">open</span><span className="hidden group-open:inline">close</span></span>
          </span>
          <span className="flex gap-2">
            <button type="button" onClick={(e) => { e.preventDefault(); onClear(); }} className="text-sm font-bold text-muted hover:text-ink">
              Clear
            </button>
            <span className="rounded-full bg-navy text-white text-sm font-bold px-4 py-1.5">
              <span className="group-open:hidden">Compare ↑</span><span className="hidden group-open:inline">Hide ↓</span>
            </span>
          </span>
        </summary>
        <div className="pb-5 overflow-x-auto">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr>
                <th className="w-32"></th>
                {items.map((it) => (
                  <th key={it.id} className="text-left align-top p-2">
                    <p className="font-extrabold">{it.title}</p>
                    <p className="text-xs text-muted font-semibold">{it.subtitle}</p>
                    <button type="button" onClick={() => onRemove(it.id)} className="text-xs text-brand font-bold mt-1">
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((label, i) => (
                <tr key={label} className="border-t border-line">
                  <td className="p-2 text-muted font-semibold">{label}</td>
                  {items.map((it) => (
                    <td key={it.id} className="p-2 font-bold">{it.rows[i][1]}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-line">
                <td></td>
                {items.map((it) => (
                  <td key={it.id} className="p-2"><DealLink id={it.id} provider={it.title} /></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
