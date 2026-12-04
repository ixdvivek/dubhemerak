/**
 * Product detail content for /products/[slug].
 *
 * Specs come from the client brochures (Dubhe Merak STP brochure and the
 * Dubhe Richus brochure). Where the brochure and the earlier wireframes
 * disagreed, the brochure wins — see README "Content notes".
 */

type Img = { src: string; alt: string; position?: string };

export type ProductFamily = "wastewater" | "drinking";

export type ProductDetail = {
  slug: string;
  name: string;
  family: ProductFamily;
  /** Division label shown in eyebrows. */
  division: string;
  metaDescription: string;
  hero: { image: Img; description: string };
  /** Four short benefit callouts on the dark strip under the hero. */
  features: readonly (readonly [string, string])[];
  overview: {
    eyebrow: string;
    title: string;
    body: readonly string[];
    image: Img & { ratio?: string; contain?: boolean };
    /** Headline numbers shown under the copy (drinking water models). */
    facts?: readonly (readonly [string, string])[];
  };
  highlight: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    checks: readonly string[];
    /** Optional "It removes" style chip row. */
    chips?: { label: string; items: readonly string[] };
    video: { src: string; label: string };
  };
  /** Brochure "Features to know more" page: annotated diagram + legend. */
  diagram?: {
    title: [string, string];
    description: string;
    image?: { src: string; width: number; height: number; alt: string };
    placeholder?: string;
    /** The diagram marks parts with numbers that match the legend order. */
    numbered?: boolean;
    legend: readonly string[];
  };
  specs: readonly (readonly [string, string])[];
  merits?: { title: [string, string]; items: readonly string[] };
  lineup?: {
    title: [string, string];
    description: string;
    models: readonly (readonly [string, string, string])[];
  };
  /** Gravity-system working cycle (drinking water). */
  cycle?: boolean;
  gallery: readonly { caption: string; src?: string }[];
  videos: readonly { title: string; body: string; src: string }[];
  maintenance: { body: string; cards: readonly (readonly [string, string])[] };
};

const merakDivision = "Dubhe Merak · Wastewater";
const richusDivision = "Dubhe Richus · Domestic water";

const richusFeatures = [
  ["Electricity-free", "Runs entirely on gravity"],
  ["No added chemicals", "Natural stone filtration"],
  ["Low maintenance", "Backwash every 5–7 days"],
  ["Reusable filter media", "No routine media replacement"],
] as const;

const richusHighlight = {
  eyebrow: "Design & technology",
  title: "Natural filtration.",
  accent: "Naturally better water.",
  body: "Patent-pending vertical machines use a non-chemical spiral spray design to improve pressure, quality and quantity. Natural stone media filter the water, while a high-speed backwash keeps the media clean.",
  checks: [
    "Steady performance and optimal flow",
    "Iron reduction with mineral preservation",
    "Easy to set up and operate, with step-by-step videos and a clear manual",
    "Filter media designed for a long service life",
  ],
  chips: { label: "Helps reduce", items: ["Iron", "Colour", "Odour", "Turbidity", "Unpleasant taste"] },
} as const;

const richusMaintenance = {
  body: "Dubhe Richus systems ask for very little: a manual backwash every 5–7 days. There's no electrician and no chemical supplier needed to keep them running.",
  cards: [
    ["Manual backwash", "Every 5–7 days, in a few minutes, using the valves on the unit."],
    ["Reusable filter media", "The natural filter media is cleaned by the backwash and designed for a long service life."],
  ],
} as const;

export const products: readonly ProductDetail[] = [
  {
    slug: "bayaweaver",
    name: "Bayaweaver",
    family: "wastewater",
    division: merakDivision,
    metaDescription:
      "Bayaweaver — a heavy-duty, fully automatic AI water treatment machine with no added treatment chemicals and low maintenance. Models 0724 to 5024.",
    hero: {
      image: { src: "/images/bayaweaver.webp", alt: "", position: "70% 50%" },
      description:
        "A heavy-duty, fully automatic AI water treatment machine. No added treatment chemicals, low maintenance and designed for treated-water reuse.",
    },
    features: [
      ["No added chemicals", "Biological treatment"],
      ["Low maintenance", "Minimal upkeep required"],
      ["Treated-water reuse", "For on-site use, subject to norms"],
      ["Movable system", "Occupies minimal space"],
    ],
    overview: {
      eyebrow: "Overview",
      title: "Heavy-duty performance, without a heavy footprint.",
      body: [
        "Bayaweaver is Dubhe Merak's fully automatic, AI-assisted water treatment system — built for sites that need heavy-duty performance without a heavy operational footprint. It uses no added treatment chemicals, is low-maintenance, and is designed for treated-water reuse.",
        "Available across five model sizes (0724 through 5024), Bayaweaver is customised to the effluent quality and quantity of each site, and its plug-and-play electrical and pipe connectors keep installation fast even in space-constrained locations.",
      ],
      image: { src: "/images/products/bayaweaver-studio.webp", alt: "Bayaweaver 0724 unit with its Schneider Electric connector", ratio: "680/600" },
    },
    highlight: {
      eyebrow: "Plug-and-play",
      title: "Built for fast,",
      accent: "easy install.",
      body: "Schneider Electric connectors and easy pipe connectors mean less on-site work, less downtime, and a customised design that adapts to the site's effluent quality and quantity.",
      checks: ["Schneider Electric connector", "Easy pipe connectors", "Customised to effluent quality and quantity"],
      video: { src: "/images/bayaweaver.webp", label: "Bayaweaver in operation" },
    },
    diagram: {
      title: ["Features", "to know more."],
      description: "A fully automatic AI system with waterproof controls, built as a plug-and-play model on patent-pending technology.",
      image: {
        src: "/images/products/bayaweaver-diagram.webp",
        width: 2269,
        height: 1152,
        alt: "Annotated Bayaweaver diagram showing the touch display, control panel, pressure meter, electric connector, pipe connector and powder-coated body",
      },
      numbered: true,
      legend: [
        "Schneider Harmony 5″ touch display",
        "Control panel with manual switches and emergency stop",
        "Analogue pressure meter",
        "Schneider Electric connector",
        "Easy pipe connector",
        "Anti-rust, powder-coated metal body",
      ],
    },
    specs: [
      ["Dimensions (L × B × H)", "80.5 × 70.5 × 158 cm"],
      ["Weight", "≈ 203 kg"],
      ["System", "Fully automatic — AI, waterproof controls"],
      ["Treatment", "No added treatment chemicals · treated-water reuse"],
      ["Models", "0724 · 1524 · 2524 · 3524 · 5024"],
      ["Also", "Movable · compact footprint"],
    ],
    lineup: {
      title: ["Five models,", "one design."],
      description: "Every model runs round the clock, 365 days a year. Pick by daily treatment volume.",
      // Capacities read from the brochure's "07k × 24h × 365" labels — confirm units with the technical team.
      models: [
        ["0724", "N Line", "7 kL/day"],
        ["1524", "N Line", "15 kL/day"],
        ["2524", "N Line", "25 kL/day"],
        ["3524", "N Line", "35 kL/day"],
        ["5024", "N Line", "50 kL/day"],
      ],
    },
    gallery: [
      { caption: "Front view", src: "/images/products/bayaweaver-studio.webp" },
      { caption: "Installed in an apartment interior", src: "/images/bayaweaver.webp" },
    ],
    videos: [
      { title: "Product overview", body: "How Bayaweaver's AI system manages treatment automatically.", src: "/images/products/bayaweaver-studio.webp" },
      { title: "Installation walkthrough", body: "Plug-and-play install, from connection to first cycle.", src: "/images/bayaweaver.webp" },
    ],
    maintenance: {
      body: "Bayaweaver is built to run with limited operator involvement. The compact, movable design keeps servicing straightforward when it's needed.",
      cards: [
        ["Semi-automatic", "Needs occasional supervision — suited to sites with on-hand facilities staff."],
        ["Fully automatic", "The AI system manages each treatment cycle with minimal supervision."],
      ],
    },
  },
  {
    slug: "tusker-gold",
    name: "Tusker Gold",
    family: "wastewater",
    division: merakDivision,
    metaDescription:
      "Tusker Gold 1724 — a fully automatic, heavy-duty sewage treatment plant: ozonised membrane bioreactor, low-odour, plug-and-play and skid-mounted.",
    hero: {
      image: { src: "/images/tusker-gold-2026.webp", alt: "", position: "62% 50%" },
      description:
        "A compact, fully automatic sewage treatment plant with low-odour operation and advanced membrane bioreactor (MBR) technology.",
    },
    features: [
      ["Fully automatic", "AI system"],
      ["Low odour", "Enclosed treatment"],
      ["Skid-mounted", "Relocatable by crane"],
      ["Aerobic treatment", "Bacterial process"],
    ],
    overview: {
      eyebrow: "Overview",
      title: "The heart of water revival.",
      body: [
        "Tusker Gold packs heavy-duty sewage treatment into a compact, well-designed unit. It offers low-odour operation, skid- or container-mounted relocation by crane, and fully automatic or semi-automatic modes.",
        "It delivers rapid, effective results with membrane bioreactor (MBR) technology and aerobic bacterial treatment — a sewage treatment plant that fits live commercial sites.",
      ],
      image: { src: "/images/tusker-gold-2026.webp", alt: "Tusker Gold 1724 unit standing in still water", ratio: "680/600", position: "68% 50%" },
    },
    highlight: {
      eyebrow: "Ozonised membrane bioreactor",
      title: "Plug in, connect the pipes,",
      accent: "and it runs.",
      body: "Each Tusker Gold arrives as a complete ozonised membrane bioreactor system (EA-20G-02R) — ozone is used for disinfection, with no other added treatment chemicals. A Schneider Electric connector and easy pipe connectors keep on-site work to plugging in and connecting up.",
      checks: [
        "Customised design for effluent quality and quantity",
        "Easy installation on site",
        "Lower maintenance costs",
        "Occupies minimal space",
      ],
      video: { src: "/images/products/tusker-gold-studio.webp", label: "Tusker Gold in operation" },
    },
    diagram: {
      title: ["Features", "to know more."],
      description: "A plug-and-play model with its own air compressor room, service duct and air vent built into the unit.",
      image: {
        src: "/images/products/tusker-gold-diagram.webp",
        width: 2448,
        height: 1161,
        alt: "Annotated Tusker Gold diagram showing the electric connector, pipe connectors, control panel, air compressor room, service duct and air vent",
      },
      legend: [
        "Schneider Electric connector",
        "Easy pipe connectors",
        "Control panel with manual switches",
        "Air compressor room",
        "Service duct",
        "Air vent",
      ],
    },
    specs: [
      ["Model", "1724"],
      ["System", "Ozonised membrane bioreactor (EA-20G-02R)"],
      ["Capacity", "20 m³/day"],
      ["Dimensions (L × B × H)", "602 × 289.5 × 210.8 cm"],
      ["Weight", "≈ 22,680 kg"],
      ["Operation", "Fully automatic or semi-automatic"],
      ["Mounting", "Skid- or container-mounted, relocatable by crane"],
    ],
    merits: {
      title: ["Why teams choose", "Tusker Gold."],
      items: [
        "Anaerobic, aerobic and physical treatment",
        "MBBR, MBR, FBBR and CPR technologies",
        "Cost-effective, efficient technology",
        "Relocatable, skid-mounted system",
        "Space-efficient footprint",
        "Simple operation and maintenance, with a long life",
        "Built-in collection tank",
        "Optimised power consumption",
        "Customised design for effluent quality and quantity",
        "Fully automatic and semi-automatic models",
        "Limited operator support for semi-automatic systems",
        "Compact, well-designed unit that blends into the site",
        "Designed to help meet discharge norms",
      ],
    },
    gallery: [
      { caption: "Tusker Gold 1724", src: "/images/tusker-gold-2026.webp" },
      { caption: "Front three-quarter view", src: "/images/products/tusker-gold-studio.webp" },
      { caption: "The heart of water revival", src: "/images/products/tusker-gold-elephant.webp" },
    ],
    videos: [
      { title: "Product overview", body: "A look at Tusker Gold's fully automatic AI system in operation.", src: "/images/products/tusker-gold-studio.webp" },
      { title: "Installation walkthrough", body: "From delivery to first automated cycle, on a live hotel site.", src: "/images/case-2.webp" },
    ],
    maintenance: {
      body: "Fully automatic models are designed to run with minimal operator input; semi-automatic models need only limited operator support. The control panel's manual switches make it easy to check status and step in when needed.",
      cards: [
        ["Semi-automatic", "Limited operator support — suited to sites with facilities staff on hand."],
        ["Fully automatic", "The AI system manages each treatment cycle with minimal supervision."],
      ],
    },
  },
  {
    slug: "narwhal-steller",
    name: "Narwhal Steller",
    family: "wastewater",
    division: "Dubhe Merak · Effluent treatment",
    metaDescription:
      "Narwhal Steller — a high-performance effluent treatment plant with membrane bioreactor (MBR) technology, moving rails or wheels and automatic or semi-automatic modes.",
    hero: {
      image: { src: "/images/narwhal-steller-bg.webp", alt: "", position: "50% 65%" },
      description:
        "A high-performance effluent treatment plant that delivers powerful, cost-effective results. Purifying the present for a better tomorrow.",
    },
    features: [
      ["Low odour", "Enclosed treatment"],
      ["Moving rails or wheels", "Flexible placement"],
      ["Auto or semi-auto", "Flexibility for any need"],
      ["MBR technology", "Aerobic bacterial treatment"],
    ],
    overview: {
      eyebrow: "Overview",
      title: "Built for demanding effluent loads.",
      body: [
        "Narwhal Steller delivers fast, reliable treatment through efficient aerobic bacteria and advanced membrane bioreactor (MBR) technology.",
        "Moving rails or wheels make placement flexible as a site changes, and automatic or semi-automatic modes suit any level of on-site staffing.",
      ],
      image: {
        src: "/images/products/narwhal-steller-studio.webp",
        alt: "Narwhal Steller 2524 ozonised membrane bioreactor unit",
        ratio: "680/600",
        contain: true,
      },
    },
    highlight: {
      eyebrow: "Membrane bioreactor (MBR)",
      title: "Advanced aerobic treatment,",
      accent: "quick outcomes.",
      body: "Narwhal Steller pairs efficient aerobic bacterial treatment with an ozonised membrane bioreactor, so effluent is treated quickly and reliably — and the unit moves with the site as its layout changes.",
      checks: [
        "Ozonised membrane bioreactor system (EA-21G-03R)",
        "Moving rails or wheels for flexible placement",
        "Automatic or semi-automatic operation",
        "Low-odour, enclosed process",
      ],
      video: { src: "/images/narwhal-steller-bg.webp", label: "Narwhal Steller in operation" },
    },
    diagram: {
      title: ["Features", "at a glance."],
      description: "An ozonised membrane bioreactor system with moving rails or wheels and a built-in control panel.",
      placeholder: "Labelled diagram coming soon",
      legend: ["Control panel", "Air compressor room", "Service duct", "Moving rails or wheels", "Electric connector", "Air vent"],
    },
    specs: [
      ["Model", "2524"],
      ["System", "Ozonised membrane bioreactor (EA-21G-03R)"],
      ["Treatment", "Aerobic bacterial + MBR"],
      ["Mobility", "Moving rails or wheels"],
      ["Operation", "Automatic or semi-automatic"],
      ["Capacity", "Customised to the site"],
    ],
    gallery: [
      { caption: "Narwhal Steller 2524", src: "/images/products/narwhal-steller-studio.webp" },
    ],
    videos: [
      { title: "Product overview", body: "How Narwhal Steller's MBR system delivers quick, reliable treatment outcomes.", src: "/images/products/narwhal-steller-studio.webp" },
      { title: "Installation walkthrough", body: "Positioning and commissioning a unit on-site.", src: "/images/narwhal-steller-bg.webp" },
    ],
    maintenance: {
      body: "Mobility is part of Narwhal Steller's maintenance story — moving the unit on rails or wheels makes routine servicing and inspection easier than a fixed installation.",
      cards: [
        ["Semi-automatic", "Occasional supervision, with limited operator support."],
        ["Automatic", "Keeps operator involvement to a minimum day to day."],
      ],
    },
  },
  {
    slug: "medium",
    name: "Medium",
    family: "drinking",
    division: richusDivision,
    metaDescription:
      "Dubhe Richus Medium — a twin-cylinder gravity water filter for single-storey homes up to 1,500 sq ft. 1,250 litres a day, no electricity, no added chemicals.",
    hero: {
      image: { src: "/images/richus-medium.webp", alt: "", position: "68% 50%" },
      description: "Twin-cylinder gravity filtration for single-storey homes. No electricity, no added chemicals.",
    },
    features: richusFeatures,
    overview: {
      eyebrow: richusDivision,
      title: "1,250 litres a day, sized for single-storey homes.",
      body: [
        "Medium is a compact, twin-cylinder gravity system built for single-storey homes up to 1,500 sq ft (≈ 139 m²). It uses the same electricity-free filtration, with no added chemicals, as every model in the range, sized for smaller daily demand.",
        "Because it runs on gravity alone, Medium works reliably even where the power supply is inconsistent — and with no added chemicals, there's nothing to reorder, measure or store.",
      ],
      facts: [
        ["1,250", "Litres per day"],
        ["1,500", "Sq ft, single-storey"],
        ["5", "Taps at a time"],
      ],
      image: { src: "/images/products/richus-design.webp", alt: "Twin-cylinder Dubhe Richus unit", ratio: "680/600", position: "50% 40%" },
    },
    highlight: { ...richusHighlight, video: { src: "/images/richus-medium.webp", label: "How gravity filtration works" } },
    specs: [
      ["Quantity", "1,250 L/day"],
      ["Suitable for", "Up to 1,500 sq ft (≈ 139 m²) single-storey house"],
      ["Cylinder", "200 mm dia · 101 cm height"],
      ["Unit total height", "≈ 125 cm"],
      ["No. of cylinders", "Twin"],
      ["Outlet size", "40 mm"],
      ["Type", "Manual backwash"],
      ["Specification", "5 taps can be used at a time"],
    ],
    cycle: true,
    gallery: [
      { caption: "Medium in its black frame", src: "/images/richus-medium.webp" },
      { caption: "Twin cylinders", src: "/images/products/richus-design.webp" },
      { caption: "Cylinder close-up", src: "/images/products/richus-closeup.webp" },
    ],
    videos: [
      { title: "Product overview", body: "How Medium filters water without electricity or added chemicals.", src: "/images/richus-medium.webp" },
      { title: "Backwash walkthrough", body: "How to perform the manual backwash — it takes a few minutes.", src: "/images/products/richus-closeup.webp" },
    ],
    maintenance: richusMaintenance,
  },
  {
    slug: "standard",
    name: "Standard",
    family: "drinking",
    division: richusDivision,
    metaDescription:
      "Dubhe Richus Standard — our most-installed gravity water filter: 2,500 litres a day for double-storey homes up to 3,500 sq ft, no electricity, no added chemicals.",
    hero: {
      image: { src: "/images/richus-standard.webp", alt: "", position: "68% 50%" },
      description: "Our most-installed model — 2,500 litres a day for a double-storey household, with no electricity and no added chemicals.",
    },
    features: richusFeatures,
    overview: {
      eyebrow: richusDivision,
      title: "2,500 litres a day for double-storey homes.",
      body: [
        "Standard is the most-installed Dubhe Richus model: a twin-cylinder gravity system with taller cylinders and a 50 mm outlet, sized for double-storey homes up to 3,500 sq ft (≈ 325 m²).",
        "It delivers 2,500 litres a day, filters with natural stone media instead of chemicals, and needs nothing more than a manual backwash every 5–7 days.",
      ],
      facts: [
        ["2,500", "Litres per day"],
        ["3,500", "Sq ft, double-storey"],
        ["5", "Taps at a time"],
      ],
      image: { src: "/images/products/thumb-standard.webp", alt: "Dubhe Richus Standard twin-cylinder filter against a sunlit garden wall", ratio: "680/600", position: "60% 50%" },
    },
    highlight: { ...richusHighlight, video: { src: "/images/richus-standard.webp", label: "How gravity filtration works" } },
    specs: [
      ["Quantity", "2,500 L/day"],
      ["Suitable for", "Up to 3,500 sq ft (≈ 325 m²) double-storey house"],
      ["Cylinder", "200 mm dia · 113 cm height"],
      ["Unit total height", "≈ 155 cm"],
      ["No. of cylinders", "Twin"],
      ["Outlet size", "50 mm"],
      ["Type", "Manual backwash"],
      ["Specification", "5 taps can be used at a time"],
    ],
    cycle: true,
    gallery: [
      { caption: "Standard against a garden wall", src: "/images/richus-standard.webp" },
      { caption: "Cylinder close-up", src: "/images/products/richus-closeup.webp" },
      { caption: "Twin cylinders", src: "/images/products/richus-design.webp" },
    ],
    videos: [
      { title: "Product overview", body: "How Standard keeps five taps flowing without electricity or added chemicals.", src: "/images/richus-standard.webp" },
      { title: "Backwash walkthrough", body: "How to perform the manual backwash — it takes a few minutes.", src: "/images/products/richus-closeup.webp" },
    ],
    maintenance: richusMaintenance,
  },
  {
    slug: "commercial",
    name: "Commercial",
    family: "drinking",
    division: richusDivision,
    metaDescription:
      "Dubhe Richus Commercial — Super Jet Technology gravity filtration designed around the property, for apartments, hotels and hospitals. Collects treated water in bulk.",
    hero: {
      image: { src: "/images/commercial-2026.webp", alt: "", position: "65% 50%" },
      description: "Super Jet Technology sized to the property, built to collect treated water in bulk — for apartments, hotels and hospitals.",
    },
    features: richusFeatures,
    overview: {
      eyebrow: richusDivision,
      title: "Designed around the property, built for bulk.",
      body: [
        "Commercial systems are customised to each site — apartments, hotels, hospitals and more. Super Jet Technology and the tallest cylinders in the range let the system collect treated water in bulk.",
        "Like every Dubhe Richus model, it runs on gravity with no added chemicals, so large properties get consistent domestic water without adding to their power or consumables bill.",
      ],
      facts: [
        ["Custom", "Designed per site"],
        ["139", "cm cylinders"],
        ["50", "mm outlet"],
      ],
      image: { src: "/images/commercial-2026.webp", alt: "Dubhe Richus Commercial multi-cylinder system", ratio: "680/600", position: "66% 50%" },
    },
    highlight: { ...richusHighlight, video: { src: "/images/commercial-2026.webp", label: "Gravity filtration explainer" } },
    specs: [
      ["Quantity", "Customised design"],
      ["Suitable for", "Apartments, hotels, hospitals, etc."],
      ["Cylinder", "200 mm dia · 139 cm height"],
      ["Unit total height", "≈ 180 cm"],
      ["No. of cylinders", "Twin (Super Jet Technology)"],
      ["Outlet size", "50 mm"],
      ["Type", "Manual backwash"],
      ["Specification", "Can collect treated water in bulk"],
    ],
    cycle: true,
    gallery: [
      { caption: "Commercial system against a sunlit wall", src: "/images/commercial-2026.webp" },
      { caption: "Cylinder close-up", src: "/images/products/richus-closeup.webp" },
    ],
    videos: [
      { title: "Product overview", body: "How Super Jet Technology scales gravity filtration for large properties.", src: "/images/commercial-2026.webp" },
      { title: "Backwash walkthrough", body: "Running the manual backwash on a multi-cylinder system.", src: "/images/products/richus-closeup.webp" },
    ],
    maintenance: richusMaintenance,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** Link for a product name used in copy (e.g. "Tusker Gold" → /products/tusker-gold). */
export const productHref = (name: string) => {
  const p = products.find((x) => x.name === name);
  return p ? `/products/${p.slug}` : "/products";
};
