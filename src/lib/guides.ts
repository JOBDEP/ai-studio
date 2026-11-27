// Guide articles. Plain, useful content is what gets a comparison site found
// on Google and approved by affiliate programmes. Add a new guide by adding an
// object to this list. It gets its own page and sitemap entry automatically.

export interface Guide {
  slug: string;
  title: string;
  description: string;
  category: "Mobile" | "Broadband";
  updated: string; // YYYY-MM-DD
  readMins: number;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  cta?: { label: string; href: string };
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-keep-your-number-when-switching",
    title: "How to keep your phone number when you switch network",
    description: "Use a free PAC code to move your number to a new network in one working day. Here's how it works, step by step.",
    category: "Mobile",
    updated: "2026-11-27",
    readMins: 3,
    sections: [
      {
        heading: "The short version",
        paragraphs: [
          "You can keep your mobile number when you move network. Text PAC to 65075 from your current phone, and your network will text you a Porting Authorisation Code (PAC) straight away. Give that code to your new network and your number moves across, usually within one working day.",
        ],
      },
      {
        heading: "Step by step",
        paragraphs: [],
        bullets: [
          "Text PAC to 65075. It's free. Your network will also tell you about any early exit fees you'd pay.",
          "Choose your new deal and order the SIM.",
          "Give the new network your PAC code when you order, or once the SIM arrives. Codes last 30 days.",
          "Your number moves over, usually the next working day. Your old contract ends automatically, so you don't need to call your old network.",
        ],
      },
      {
        heading: "Don't want to keep your number?",
        paragraphs: [
          "Text STAC to 75075 instead. You'll get a Service Termination Authorisation Code. Give it to your new network and your old contract will be cancelled for you.",
        ],
      },
      {
        heading: "Check before you switch",
        paragraphs: [
          "If you're still in a minimum contract term, you may have to pay early exit fees. The text you get back with your PAC tells you the amount. If your phone was bought on the contract, check it's unlocked before moving to a different network.",
        ],
      },
    ],
    cta: { label: "Compare SIM-only deals", href: "/sim-only" },
  },
  {
    slug: "how-to-switch-broadband-provider",
    title: "How to switch broadband provider (without the hassle)",
    description: "In the UK your new broadband provider handles almost the whole switch for you. Here's what to check and what happens.",
    category: "Broadband",
    updated: "2026-11-27",
    readMins: 4,
    sections: [
      {
        heading: "Your new provider does most of the work",
        paragraphs: [
          "Under Ofcom's One Touch Switch process, you usually just sign up with the new provider. They contact your old provider, arrange the switch date and the old service is cancelled when the new one starts. You normally don't need to call your old provider at all.",
        ],
      },
      {
        heading: "Before you switch",
        paragraphs: [],
        bullets: [
          "Check whether you're still in contract. Leaving early can mean exit fees. Your provider must tell you when your contract is ending.",
          "Check what's available at your address. Speeds and deals vary by postcode, especially for full fibre.",
          "Compare the total cost, not just the monthly price. Add up setup fees and the yearly price rises over the whole contract.",
          "Look at the average speed. That's what most customers get at peak time, not the maximum.",
        ],
      },
      {
        heading: "After you sign up",
        paragraphs: [
          "You'll get a switch date. If an engineer is needed (common for full fibre), you'll be given an appointment. You have a 14-day cooling-off period for contracts you sign online or by phone, so you can cancel if you change your mind.",
        ],
      },
      {
        heading: "Out of contract? You're probably overpaying",
        paragraphs: [
          "Once your minimum term ends, prices often go up. Switching, or at least calling your provider to ask for a better deal, can save a lot each year.",
        ],
      },
    ],
    cta: { label: "Compare broadband deals", href: "/broadband" },
  },
  {
    slug: "how-much-mobile-data-do-i-need",
    title: "How much mobile data do I actually need?",
    description: "Most people pay for far more data than they use. Here's a simple way to work out the right amount.",
    category: "Mobile",
    updated: "2026-11-27",
    readMins: 3,
    sections: [
      {
        heading: "Check what you use now",
        paragraphs: [
          "The easiest way is to look at your real usage. On iPhone go to Settings → Mobile Data. On Android go to Settings → Network & internet → Data usage. Look at the last few months and add a little headroom.",
        ],
      },
      {
        heading: "Rough guide (per month)",
        paragraphs: ["These are rough estimates. Actual usage depends on your apps and video quality settings."],
        bullets: [
          "Light (under 5GB): messaging, email, maps, a little browsing, mostly on Wi-Fi.",
          "Medium (5–30GB): daily social media, music streaming, some video away from Wi-Fi.",
          "Heavy (30–100GB): lots of video, social media and streaming on the go.",
          "Very heavy (unlimited): streaming HD video every day, or using your phone as a hotspot.",
        ],
      },
      {
        heading: "Save money",
        paragraphs: [
          "Turn on Wi-Fi at home and work, set streaming apps to lower quality on mobile data, and choose a rolling 1-month SIM if you're unsure. You can change plan whenever you like.",
        ],
      },
    ],
    cta: { label: "Find SIM deals by data", href: "/sim-only" },
  },
  {
    slug: "what-broadband-speed-do-i-need",
    title: "What broadband speed do I need?",
    description: "Faster isn't always better value. Pick the right speed for your household and stop overpaying.",
    category: "Broadband",
    updated: "2026-11-27",
    readMins: 3,
    sections: [
      {
        heading: "It depends on how many people use it at once",
        paragraphs: [
          "Speed is shared by everyone online in your home at the same time. One person browsing needs very little. A family streaming 4K, gaming and on video calls at once needs much more.",
        ],
      },
      {
        heading: "Rough guide (average download speed)",
        paragraphs: [],
        bullets: [
          "Up to 40Mbps: 1–2 people, browsing, email, HD streaming on one screen.",
          "40–100Mbps: 2–4 people, HD streaming on a few screens, video calls, working from home.",
          "100–500Mbps: busy households, 4K streaming on several screens, gaming, big downloads.",
          "500Mbps+: very heavy use, large file uploads, or many people online at once.",
        ],
      },
      {
        heading: "Don't forget upload speed",
        paragraphs: [
          "If you work from home, upload big files or stream, upload speed matters too. Full fibre usually has much better upload speeds than part-fibre broadband.",
        ],
      },
    ],
    cta: { label: "Compare broadband by speed", href: "/broadband" },
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}
