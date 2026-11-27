# SwitchKit: SIM-only & broadband comparison site

A fast, honest UK comparison site that earns money through **affiliate commission**:
visitors compare deals, click **Get deal**, and if they sign up the provider pays you.

Built with Next.js 14 (App Router), TypeScript and Tailwind. No database or API keys needed.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Where things live

| What | File |
|---|---|
| Site name, email, owner | `src/lib/site.ts` |
| **Deals and affiliate links** | `src/lib/deals.ts` |
| Guide articles | `src/lib/guides.ts` |
| Pages | `src/app/*` |
| Affiliate redirect (`/go/<deal-id>`) | `src/app/go/[id]/route.ts` |

## Features

- SIM-only comparison: filter by data, contract, network and max price; sort by monthly price, total cost or data
- Broadband comparison: filter by speed, contract, full fibre and provider; sort by price, total cost or speed
- Shows **total contract cost** and **in-contract price rises** next to every deal
- Compare up to 3 deals side by side
- "Cheapest", "Fastest", "Most data" and "Best £ per Mbps" badges
- Results sorted by price/speed/data, **never by commission**
- All deal links go through `/go/<id>` with `rel="sponsored nofollow"` (what Google requires for paid links)
- Guides with Article structured data, sitemap.xml and robots.txt for Google
- About, How we make money (affiliate disclosure), Contact and Privacy pages, which affiliate networks check for

## ⚠️ Launch checklist

The deals in `src/lib/deals.ts` are **sample data with example prices**. While any deal has
`sample: true`, an orange "Demo mode" banner shows on every page. Don't remove the banner
by hand. Replace the data properly:

1. **Pick a name and domain.** Edit `src/lib/site.ts`. Check the name isn't taken.
2. **Fill in your details.** Set your real email and name/company in `site.ts`, and personalise `/about`.
3. **Deploy** (free on Vercel): import the repo at https://vercel.com/new and set
   `NEXT_PUBLIC_SITE_URL` to your domain.
4. **Write more guides** in `src/lib/guides.ts` (aim for 15–20 useful pages) before applying.
5. **Apply to Awin** (and other networks), then to each provider's programme.
6. **Replace every deal** with real prices from the provider, paste your affiliate tracking link
   into `affiliateUrl`, set `checkedOn` to today and `sample: false`.
7. **Re-check prices regularly.** Wrong prices lose trust and break affiliate terms.

## Rules to stay on the right side of

- **Always disclose** that you earn commission (already in the footer and `/how-we-make-money`).
- **Handset (phone-on-contract) deals** are usually credit agreements. Promoting them in the UK can
  need FCA consumer-credit permission. This site sticks to SIM-only and broadband, which don't.
- **Broadband speeds**: show *average* speeds as the providers state them (Ofcom/ASA rules).
- If you add analytics or ad tracking, update the privacy policy and add a cookie banner where required.
