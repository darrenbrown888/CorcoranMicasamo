/**
 * Inventory data lives in an Open-Realty database on the existing
 * micasamo.com backend — see docs/INVENTORY.md for the wiring plan.
 *
 * Until that adapter is built, the design renders against ONE canonical
 * example listing. Do not add more listings here — wire the real feed instead.
 */

export type Property = {
  id: string;
  slug: string;
  ref: string;
  town: string;
  title: string;
  type: "Villa" | "Apartment" | "Townhouse" | "Penthouse" | "Plot";
  beds: number;
  baths: number;
  sqm: number;
  sqmPlot?: number;
  price: string;
  priceNum: number;
  image: string;
  region: "costa-blanca" | "costa-calida" | "costa-almeria";
  features: string[];
  description: string[];
};

export const exampleProperty: Property = {
  id: "14653",
  slug: "villa-in-finestrat-14653",
  ref: "N6130",
  town: "Finestrat",
  title: "Sea-view villa above Benidorm bay",
  type: "Villa",
  beds: 4,
  baths: 5,
  sqm: 486,
  sqmPlot: 880,
  price: "€1,400,000",
  priceNum: 1400000,
  image: "/properties/portfolio/p-14653.jpg",
  region: "costa-blanca",
  features: [
    "Private heated pool",
    "Panoramic sea views",
    "Air conditioning (zoned)",
    "Underfloor heating",
    "Outdoor kitchen & dining",
    "Two-car garage",
    "Mature Mediterranean garden",
    "Energy class B",
  ],
  description: [
    "Set above Benidorm bay in the hills of Finestrat, this four-bedroom villa balances easy indoor-outdoor living with the kind of restraint we look for. Generous proportions across 486 m² of build, light from more than one direction in every principal room, and finishes chosen for how they age — not how they photograph for a portal.",
    "Mornings happen on the upper terrace. The kitchen anchors the home, opening to a living space that is just as comfortable for an espresso for one as it is for a long lunch with friends. The four bedrooms each carry their own quiet, and the five bathrooms are finished with travertine and brass — the small details that make a home feel considered rather than merely specified.",
    "Finestrat sits between the sea and the Sierra Cortina. Beaches, marinas and the mountains are all within an unhurried drive. Alicante airport is under an hour away, with direct flights to most of northern Europe.",
  ],
};

export const coastlines = [
  { key: "costa-blanca", name: "Costa Blanca", towns: "Alicante to Dénia · Calpe · Altea · Jávea · Moraira" },
  { key: "costa-calida", name: "Costa Cálida", towns: "Mar Menor · La Manga Club · Cartagena · Murcia" },
  { key: "costa-almeria", name: "Costa Almería", towns: "Águilas · Mojácar · Almería" },
] as const;

export const regionsList = [
  "Altea", "Calpe", "Jávea", "Moraira", "Benissa", "Dénia", "Benidorm",
  "Alicante", "La Manga Club", "Cartagena", "Mar Menor", "Águilas",
  "Mazarrón", "Murcia",
];

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;        // webp preferred, jpg fallback also present
  photoFallback: string;
  email: string;
  phone?: string;
};

export const team: TeamMember[] = [
  {
    slug: "darren",
    name: "Darren Brown",
    role: "General Manager",
    photo: "/brand/team/darren.webp",
    photoFallback: "/brand/team/darren.jpg",
    email: "darren@corcoranmicasamo.com",
    phone: "+34 630 310 550",
  },
  {
    slug: "natalie",
    name: "Natalie Brown",
    role: "Client Management",
    photo: "/brand/team/natalie.webp",
    photoFallback: "/brand/team/natalie.jpg",
    email: "natalie@corcoranmicasamo.com",
  },
  {
    slug: "celine",
    name: "Céline Mariano",
    role: "Senior Real Estate Consultant",
    photo: "/brand/team/celine.webp",
    photoFallback: "/brand/team/celine.jpg",
    email: "celine@corcoranmicasamo.com",
    phone: "+34 604 103 713",
  },
  {
    slug: "charlie",
    name: "Charlie Pauffley",
    role: "Senior Real Estate Consultant",
    photo: "/brand/team/charlie.webp",
    photoFallback: "/brand/team/charlie.jpg",
    email: "charlie@corcoranmicasamo.com",
    phone: "+34 630 310 550",
  },
  {
    slug: "taneesha",
    name: "Taneesha Whelan",
    role: "Executive Assistant",
    photo: "/brand/team/taneesha.webp",
    photoFallback: "/brand/team/taneesha.jpg",
    email: "taneesha@corcoranmicasamo.com",
    phone: "+34 671 986 778",
  },
  {
    slug: "fraser",
    name: "Fraser Paterson",
    role: "Senior Real Estate Consultant",
    photo: "/brand/team/fraser.webp",
    photoFallback: "/brand/team/fraser.jpg",
    email: "fraser@corcoranmicasamo.com",
    phone: "+34 645 553 406",
  },
];

export const offices = [
  {
    city: "La Manga Club",
    label: "La Manga Club Office",
    street: "Monteclaro, 1",
    locality: "La Manga Club, Cartagena",
    region: "Murcia 30389, Spain",
  },
  {
    city: "San Javier",
    label: "San Javier Office",
    street: "Av. de la Unión Comercial / C. del Molino, 28",
    locality: "San Javier",
    region: "Murcia 30730, Spain",
  },
];

export const contact = {
  email: "hello@corcoranmicasamo.com",
  phone: "+34 868 482 547",
  whatsapp: "+34 663 995 376",
};

export const missionValues: { title: string; body: string }[] = [
  {
    title: "Accountability",
    body: "Transparent advice, every step. We tell you what you need to hear — not what you want to hear — and back it with research, paperwork and a clear paper trail.",
  },
  {
    title: "Assertiveness",
    body: "Sharp local negotiation, deeper-than-portal market knowledge. We unearth properties others overlook, and know how to win them at the right price.",
  },
  {
    title: "Adaptability",
    body: "Buying in Spain is rarely a one-size journey. We adapt to your timeline, your language and your idea of home — courtyard, marina apartment or hilltop villa.",
  },
];

export const sellerFaqs = [
  { q: "How is Corcoran Micasamo different from a local agency?", a: "We combine on-the-ground knowledge of three coastlines with Corcoran's global platform — your property reaches qualified buyers in more than 40 countries, not just a regional portal." },
  { q: "What does it cost to list with you?", a: "We work on a single, transparent commission only paid on successful sale. No upfront fees, no photography surcharges, no surprises in your closing statement." },
  { q: "What happens after I instruct you?", a: "Within 72 hours we deliver a market positioning report, a professional photo and video brief, and a campaign plan tailored to your property." },
  { q: "Do you handle legal and tax matters?", a: "We don't practice law, but we have vetted lawyers, gestores, and tax advisors we work with daily and will introduce you to the right ones for your situation." },
];
