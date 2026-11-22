"use client";

import { useEffect, useState } from "react";

interface Usage {
  spentUsd: number;
  budgetUsd: number;
  remainingUsd: number;
  percentUsed: number;
}

export default function BudgetMeter({ refreshKey }: { refreshKey: number }) {
  const [usage, setUsage] = useState<Usage | null>(null);

  useEffect(() => {
    fetch("/api/usage")
      .then((r) => r.json())
      .then(setUsage)
      .catch(() => setUsage(null));
  }, [refreshKey]);

  if (!usage) return null;

  const barColor =
    usage.percentUsed >= 90 ? "bg-red-500" : usage.percentUsed >= 60 ? "bg-orange-400" : "bg-accent2";

  return (
    <div className="w-40 sm:w-56 shrink-0 rounded-2xl bg-soft border border-line px-3 py-2">
      <div className="flex justify-between text-xs font-semibold text-muted mb-1">
        <span className="hidden sm:inline">Monthly budget</span><span className="sm:hidden">Budget</span>
        <span className="text-ink">
          ${usage.spentUsd.toFixed(2)} / ${usage.budgetUsd.toFixed(2)}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-line overflow-hidden">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${usage.percentUsed}%` }} />
      </div>
    </div>
  );
}
