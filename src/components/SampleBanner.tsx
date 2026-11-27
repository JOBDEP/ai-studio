import { HAS_SAMPLE_DATA } from "@/lib/deals";

// Shown automatically while any deal in src/lib/deals.ts is still sample data.
export default function SampleBanner() {
  if (!HAS_SAMPLE_DATA) return null;
  return (
    <div className="bg-orange-100 text-orange-900 text-xs sm:text-sm font-semibold text-center px-4 py-2">
      Demo mode: deals shown are example prices, not real offers. Replace them in <code>src/lib/deals.ts</code>{" "}
      before launch.
    </div>
  );
}
