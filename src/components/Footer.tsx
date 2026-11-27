import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 text-sm mt-16">
      <div className="max-w-6xl mx-auto px-5 py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-extrabold text-white">{SITE.name}</p>
          <p className="mt-2 max-w-sm">{SITE.tagline}</p>
          <p className="mt-4 max-w-md text-xs text-white/50">
            {SITE.name} is free to use. We may earn a commission from providers when you buy through links on
            our site. This never changes the price you pay or the order of results.{" "}
            <Link href="/how-we-make-money" className="underline hover:text-white">
              How we make money
            </Link>
            .
          </p>
        </div>
        <div>
          <p className="font-bold text-white mb-3">Compare</p>
          <ul className="space-y-2">
            <li><Link href="/sim-only" className="hover:text-white">SIM-only deals</Link></li>
            <li><Link href="/broadband" className="hover:text-white">Broadband deals</Link></li>
            <li><Link href="/guides" className="hover:text-white">Guides</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white mb-3">About</p>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-white">About us</Link></li>
            <li><Link href="/how-we-make-money" className="hover:text-white">How we make money</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-5 py-5 text-xs text-white/40">
          © {new Date().getFullYear()} {SITE.name}. Prices and availability can change. Always check the final
          price with the provider before you buy.
        </p>
      </div>
    </footer>
  );
}
