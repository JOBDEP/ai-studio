// ─────────────────────────────────────────────────────────────────────────────
// DEAL DATA
//
// IMPORTANT: every deal below is SAMPLE DATA with example prices, so the site
// has something to show while you build it. They are NOT real offers.
//
// Before you launch:
//  1. Join the providers' affiliate programmes (Awin, etc.).
//  2. Replace each deal with a real one from the provider's affiliate feed or
//     website, and paste your affiliate tracking link into `affiliateUrl`.
//  3. Set `sample: false` on each real deal. While ANY deal still has
//     `sample: true`, a warning banner is shown across the site.
//  4. Update `checkedOn` whenever you re-check a price.
// ─────────────────────────────────────────────────────────────────────────────

export interface SimDeal {
  id: string;
  provider: string;
  network: string; // the network the provider runs on
  dataGb: number | null; // null = unlimited
  monthlyPrice: number; // GBP
  contractMonths: number; // 1 = rolling monthly
  fiveG: boolean;
  euRoaming: boolean;
  perks: string[];
  affiliateUrl: string;
  checkedOn: string; // YYYY-MM-DD
  sample: boolean;
}

export interface BroadbandDeal {
  id: string;
  provider: string;
  name: string;
  avgSpeedMbps: number; // average download speed
  monthlyPrice: number; // GBP
  upfrontCost: number; // GBP setup / delivery
  contractMonths: number;
  fullFibre: boolean;
  priceRise: string; // in-contract price rise, as stated by the provider
  perks: string[];
  affiliateUrl: string;
  checkedOn: string;
  sample: boolean;
}

export const SIM_DEALS: SimDeal[] = [
  { id: "sim-smarty-30", provider: "SMARTY", network: "Three", dataGb: 30, monthlyPrice: 7, contractMonths: 1, fiveG: true, euRoaming: true, perks: ["No credit check", "Cancel any time"], affiliateUrl: "https://smarty.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "sim-giffgaff-35", provider: "giffgaff", network: "O2", dataGb: 35, monthlyPrice: 10, contractMonths: 1, fiveG: true, euRoaming: true, perks: ["Rolling monthly", "Wi-Fi calling"], affiliateUrl: "https://www.giffgaff.com", checkedOn: "2026-11-27", sample: true },
  { id: "sim-voxi-unl", provider: "VOXI", network: "Vodafone", dataGb: null, monthlyPrice: 20, contractMonths: 1, fiveG: true, euRoaming: false, perks: ["Unlimited data", "Endless social media"], affiliateUrl: "https://www.voxi.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "sim-idmobile-50", provider: "iD Mobile", network: "Three", dataGb: 50, monthlyPrice: 9, contractMonths: 24, fiveG: true, euRoaming: true, perks: ["Price fixed for contract", "Data rollover"], affiliateUrl: "https://www.idmobile.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "sim-lebara-10", provider: "Lebara", network: "Vodafone", dataGb: 10, monthlyPrice: 5, contractMonths: 1, fiveG: true, euRoaming: true, perks: ["Free international minutes"], affiliateUrl: "https://www.lebara.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "sim-ee-100", provider: "EE", network: "EE", dataGb: 100, monthlyPrice: 18, contractMonths: 24, fiveG: true, euRoaming: false, perks: ["Fastest network in tests", "Apple TV+ option"], affiliateUrl: "https://ee.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "sim-three-unl", provider: "Three", network: "Three", dataGb: null, monthlyPrice: 16, contractMonths: 24, fiveG: true, euRoaming: true, perks: ["Unlimited data", "Go Roam in 70+ destinations"], affiliateUrl: "https://www.three.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "sim-tesco-25", provider: "Tesco Mobile", network: "O2", dataGb: 25, monthlyPrice: 10, contractMonths: 12, fiveG: true, euRoaming: true, perks: ["Clubcard prices", "Capped bills"], affiliateUrl: "https://www.tescomobile.com", checkedOn: "2026-11-27", sample: true },
  { id: "sim-vodafone-unl", provider: "Vodafone", network: "Vodafone", dataGb: null, monthlyPrice: 22, contractMonths: 24, fiveG: true, euRoaming: true, perks: ["Unlimited data", "Entertainment add-ons"], affiliateUrl: "https://www.vodafone.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "sim-o2-60", provider: "O2", network: "O2", dataGb: 60, monthlyPrice: 15, contractMonths: 12, fiveG: true, euRoaming: true, perks: ["O2 Priority perks"], affiliateUrl: "https://www.o2.co.uk", checkedOn: "2026-11-27", sample: true },
];

export const BROADBAND_DEALS: BroadbandDeal[] = [
  { id: "bb-vodafone-full-fibre-74", provider: "Vodafone", name: "Full Fibre 74", avgSpeedMbps: 74, monthlyPrice: 24, upfrontCost: 0, contractMonths: 24, fullFibre: true, priceRise: "+£3/month each April", perks: ["Wi-Fi 6 router"], affiliateUrl: "https://www.vodafone.co.uk/broadband", checkedOn: "2026-11-27", sample: true },
  { id: "bb-sky-fibre-essential", provider: "Sky", name: "Fibre Essential", avgSpeedMbps: 36, monthlyPrice: 26, upfrontCost: 20, contractMonths: 18, fullFibre: false, priceRise: "+£3/month each April", perks: ["Sky TV bundles available"], affiliateUrl: "https://www.sky.com/broadband", checkedOn: "2026-11-27", sample: true },
  { id: "bb-bt-full-fibre-150", provider: "BT", name: "Full Fibre 150", avgSpeedMbps: 150, monthlyPrice: 32, upfrontCost: 0, contractMonths: 24, fullFibre: true, priceRise: "+£3.50/month each April", perks: ["Smart Hub 2", "Stay Fast Guarantee"], affiliateUrl: "https://www.bt.com/broadband", checkedOn: "2026-11-27", sample: true },
  { id: "bb-virgin-m125", provider: "Virgin Media", name: "M125 Fibre", avgSpeedMbps: 132, monthlyPrice: 27, upfrontCost: 35, contractMonths: 18, fullFibre: false, priceRise: "+£4/month each April", perks: ["Hub 5 router"], affiliateUrl: "https://www.virginmedia.com/broadband", checkedOn: "2026-11-27", sample: true },
  { id: "bb-virgin-gig1", provider: "Virgin Media", name: "Gig1 Fibre", avgSpeedMbps: 1130, monthlyPrice: 49, upfrontCost: 35, contractMonths: 18, fullFibre: false, priceRise: "+£4/month each April", perks: ["Gigabit speeds", "Intelligent Wi-Fi Plus"], affiliateUrl: "https://www.virginmedia.com/broadband", checkedOn: "2026-11-27", sample: true },
  { id: "bb-talktalk-fibre-65", provider: "TalkTalk", name: "Fibre 65", avgSpeedMbps: 67, monthlyPrice: 25, upfrontCost: 0, contractMonths: 24, fullFibre: false, priceRise: "+£3/month each April", perks: ["No upfront cost"], affiliateUrl: "https://www.talktalk.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "bb-community-fibre-500", provider: "Community Fibre", name: "500Mbps Full Fibre", avgSpeedMbps: 500, monthlyPrice: 25, upfrontCost: 0, contractMonths: 24, fullFibre: true, priceRise: "Fixed price for contract", perks: ["London only", "Symmetric upload"], affiliateUrl: "https://communityfibre.co.uk", checkedOn: "2026-11-27", sample: true },
  { id: "bb-plusnet-full-fibre-145", provider: "Plusnet", name: "Full Fibre 145", avgSpeedMbps: 145, monthlyPrice: 27, upfrontCost: 0, contractMonths: 24, fullFibre: true, priceRise: "+£3/month each April", perks: ["UK-based support"], affiliateUrl: "https://www.plus.net", checkedOn: "2026-11-27", sample: true },
  { id: "bb-ee-full-fibre-500", provider: "EE", name: "Full Fibre 500", avgSpeedMbps: 500, monthlyPrice: 38, upfrontCost: 0, contractMonths: 24, fullFibre: true, priceRise: "+£3.50/month each April", perks: ["Data boost for EE mobile"], affiliateUrl: "https://ee.co.uk/broadband", checkedOn: "2026-11-27", sample: true },
];

export const HAS_SAMPLE_DATA = [...SIM_DEALS, ...BROADBAND_DEALS].some((d) => d.sample);

export function totalContractCost(monthly: number, months: number, upfront = 0) {
  return monthly * months + upfront;
}

export function formatGbp(n: number) {
  return n % 1 === 0 ? `£${n}` : `£${n.toFixed(2)}`;
}

export function dataLabel(gb: number | null) {
  return gb === null ? "Unlimited" : `${gb}GB`;
}

export function contractLabel(months: number) {
  return months === 1 ? "1-month rolling" : `${months} months`;
}

export function findDeal(id: string) {
  return SIM_DEALS.find((d) => d.id === id) ?? BROADBAND_DEALS.find((d) => d.id === id);
}
