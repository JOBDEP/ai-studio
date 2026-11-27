// Central site settings. Change the name here and it updates everywhere.
// Before launching, check the name isn't already a UK trademark or company
// (https://www.gov.uk/search-for-trademark) and buy a matching domain.
export const SITE = {
  name: "SwitchKit",
  tagline: "Compare SIM-only and broadband deals. Pay less every month.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contactEmail: "hello@example.com", // replace with your real address
  // Shown on legal pages. Use your real name or company name.
  owner: "SwitchKit (replace with your name or company)",
  country: "United Kingdom",
};
