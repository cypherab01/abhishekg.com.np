/**
 * Homepage wording, written by hand because it must say something only this
 * person can say. Every claim comes from the project records and the code:
 * update it when the work changes. Entries whose project is not public are
 * left out automatically.
 */
const slugs = {
  kmc: "kathmandu-metropolitan-city-official-government-website-content-platform",
  pasal24: "pasal24-end-to-end-e-commerce-platform-from-order-to-doorstep",
  nepse: "nepse-trading-journal-accurate-profit-tax-tracking-for-stock-investors",
  envvault: "envvault-encrypted-self-hostable-secrets-manager-for-developers",
};

export const homeCopy = {
  headline: "I build software that has to be right.",
  lead: "I take a problem from data model to production, including what happens when things go wrong. My work serves 8,000+ weekly users in government and 1,000+ students every week in education.",
};

export const problems = [
  {
    slug: slugs.pasal24,
    problem: "Two customers buy the last item at the same moment.",
    solution:
      "Stock is locked inside the checkout itself, so only one order goes through, and every change in stock leaves a record.",
  },
  {
    slug: slugs.nepse,
    problem: "The fee rate changes, but last year’s profit must not.",
    solution:
      "Fee rules are stored by date and never overwritten, so every past trade keeps the numbers it was settled with.",
  },
  {
    slug: slugs.kmc,
    problem: "A public service has to work for everyone, on any connection.",
    solution:
      "The home page became 43% lighter, and Lighthouse accessibility scores rose to 100.",
  },
  {
    slug: slugs.envvault,
    problem: "A leaked database should not mean leaked secrets.",
    solution:
      "Secrets are encrypted before they are stored, and access can be cut off for one project without touching the rest.",
  },
];
