/**
 * Content and data for /snug. Brand figures are garment chest (cm) of regular-fit
 * t-shirts from each brand's published size chart, checked Sep 2026, as held in
 * Snug's reference database. SAHAJ is a fictional sample store with a made-up chart.
 */
import { SITE_URL } from "./site";
import type { Chart } from "./snug_engine";

export { translate, type Chart, type Match, type Size } from "./snug_engine";

export const SNUG_URL = `${SITE_URL}/snug`;
export const SNUG_TITLE = "Snug: size recommendations for Shopify t-shirt brands";
export const SNUG_DESCRIPTION =
  "Snug tells your shoppers which size to take in your tees, from the brand and size they already wear. A size recommendation widget for Indian Shopify t-shirt and polo brands, built to cut size returns.";
export const SNUG_OG = { path: "/snug/og.png", width: 1200, height: 630, type: "image/png", alt: "Snug. Your size, translated." };

export const DATA_SOURCE = "Garment chest, regular-fit tees, from brand size charts, checked Sep 2026.";

/** Reference brands shown in the demo (regular-fit tees, real figures). */
export const BRANDS: Chart[] = [
  {
    id: "bewakoof",
    name: "Bewakoof",
    sizes: [
      { size: "S", chest: 96.5 },
      { size: "M", chest: 101.6 },
      { size: "L", chest: 106.7 },
      { size: "XL", chest: 111.8 },
    ],
  },
  {
    id: "nobero",
    name: "Nobero",
    sizes: [
      { size: "S", chest: 96.5 },
      { size: "M", chest: 101.6 },
      { size: "L", chest: 106.7 },
      { size: "XL", chest: 111.8 },
    ],
  },
  {
    id: "bear-house",
    name: "The Bear House",
    sizes: [
      { size: "S", chest: 101.6 },
      { size: "M", chest: 108.0 },
      { size: "L", chest: 114.3 },
      { size: "XL", chest: 120.7 },
    ],
  },
];

/** Fictional sample store (made-up chart, regular fit). */
export const SAMPLE_STORE: Chart = {
  id: "sahaj",
  name: "SAHAJ",
  sizes: [
    { size: "S", chest: 99 },
    { size: "M", chest: 104 },
    { size: "L", chest: 109 },
    { size: "XL", chest: 114 },
    { size: "XXL", chest: 119 },
  ],
};

export const REFERENCE_BRANDS = ["Being Human", "Bewakoof", "Nobero", "Snitch", "The Bear House"];

export const PLANS = [
  { name: "Starter", price: "₹999", period: "per 30 days", allowance: 10000, allowanceLabel: "10,000", note: "recommendations" },
  { name: "Growth", price: "₹2,999", period: "per 30 days", allowance: 50000, allowanceLabel: "50,000", note: "recommendations" },
  { name: "Enterprise", price: "Custom", period: "per 30 days", allowance: 0, allowanceLabel: "50,000+", note: "recommendations" },
] as const;

export const FOUNDING = {
  open: 5,
  total: 5,
  gets: [
    "Your first month free",
    "We set Snug up for you",
    "A direct line to both founders",
    "We add the brands your shoppers wear",
    "Featured as a founding brand",
  ],
  asks: [
    "Honest feedback",
    "Size-return numbers, before and after",
    "Permission to share results, with your name",
  ],
};

export const FAQ = [
  {
    q: "Does the shopper need a measuring tape?",
    a: "No. They pick a tee they already own and the size they wear in it.",
  },
  {
    q: "Which brands can shoppers pick from?",
    a: `Today: ${REFERENCE_BRANDS.slice(0, -1).join(", ")} and ${REFERENCE_BRANDS.at(-1)}, for t-shirts and polos. Founding brands can request more.`,
  },
  {
    q: "How does Snug decide the size?",
    a: "It estimates the shopper’s chest from the tee they own and its fit, then picks the closest size on your chart.",
  },
  {
    q: "Will it match my theme?",
    a: "Yes. Change the button text, colours, position and the dialog’s look.",
  },
  {
    q: "Is there a free trial?",
    a: "Only for the Founding Five: the first month is free, then standard pricing.",
  },
];

export const snugJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SNUG_URL}#app`,
      name: "Snug",
      url: SNUG_URL,
      description: SNUG_DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web (Shopify)",
      image: `${SITE_URL}${SNUG_OG.path}`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      creator: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Planicle Labs",
      url: SITE_URL,
    },
    {
      "@type": "WebPage",
      "@id": `${SNUG_URL}#webpage`,
      url: SNUG_URL,
      name: SNUG_TITLE,
      description: SNUG_DESCRIPTION,
      inLanguage: "en-IN",
      about: { "@id": `${SNUG_URL}#app` },
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Planicle Labs" },
    },
    {
      "@type": "FAQPage",
      "@id": `${SNUG_URL}#faq`,
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};
