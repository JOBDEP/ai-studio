import Link from "next/link";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/sim-only", label: "SIM-only" },
  { href: "/broadband", label: "Broadband" },
  { href: "/guides", label: "Guides" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid place-items-center w-8 h-8 rounded-xl bg-navy text-accent font-extrabold">⇄</span>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight">{SITE.name}</span>
        </Link>
        <nav className="flex gap-3 sm:gap-7 text-[13px] sm:text-sm font-bold text-muted whitespace-nowrap">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
