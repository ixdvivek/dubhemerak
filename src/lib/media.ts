/**
 * News & events and blog posts. All entries are DUMMY content for the
 * design build — they become CMS entries once the Laravel admin is live.
 */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, used for sorting and <time>. */
  date: string;
  category: string;
  image: { src: string; alt: string; position?: string };
  readTime?: string;
  /** `tickets`: external ticket / registration link ("#" until the client supplies it). */
  event?: { when: string; city: string; venue: string; stand: string; timings: string; tickets: string };
  lead: string;
  body: { heading?: string; paragraphs: string[] }[];
  figure: { src: string; caption: string };
  quote?: { text: string; by: string };
};

const genericBody = (topic: string): Post["body"] => [
  {
    paragraphs: [
      `This is placeholder copy for the ${topic} story. The final text will come from the Dubhe Merak team and be published from the admin panel.`,
      "Each article supports a lead paragraph, sub-headings, body text, a captioned photo and a pull quote, so long-form stories keep the same rhythm as the rest of the site.",
    ],
  },
  {
    heading: "What happens next",
    paragraphs: ["Placeholder paragraph describing next steps, dates or where to find more information. Replace before go-live."],
  },
];

export const news: Post[] = [
  {
    slug: "kerala-water-expo-2026",
    title: "Dubhe Merak at the Kerala Water Expo 2026",
    excerpt: "See Narwhal Steller and the Tusker Gold line-up live, and talk to our engineers about your site.",
    date: "2026-12-12",
    category: "Event",
    image: { src: "/images/products/narwhal-steller-sky.webp", alt: "Narwhal Steller treatment plant on open water beside a narwhal", position: "50% 55%" },
    event: { when: "12–14 December 2026", city: "Kochi, Keralam", venue: "Adlux International Convention Centre, Kochi", stand: "Hall B · Stand 24", timings: "10:00 am – 6:00 pm", tickets: "#" },
    lead: "We're bringing the full Dubhe Merak line-up to the Kerala Water Expo — the first time Narwhal Steller will be shown in public.",
    body: [
      {
        paragraphs: [
          "Across three days, our engineers will run live demonstrations of Bayaweaver, Tusker Gold and Narwhal Steller, and walk visitors through how each plant handles sewage and effluent.",
          "Facility heads, hoteliers and builders can book a 20-minute site consultation at the stand to size a system for their property.",
        ],
      },
      {
        heading: "What to expect at the stand",
        paragraphs: ["Live treatment demos every hour, a Dubhe Richus domestic-water corner, and a short talk each afternoon on treated-water reuse for commercial sites."],
      },
    ],
    figure: { src: "/images/tusker-gold-2026.webp", caption: "Tusker Gold on display (placeholder photo)." },
    quote: { text: "We want people to see the water before and after — that does more than any brochure.", by: "Dubhe Merak engineering team" },
  },
  {
    slug: "narwhal-steller-2524-production",
    title: "Narwhal Steller 2524 enters production",
    excerpt: "Our largest effluent treatment plant is now available for commercial orders.",
    date: "2026-11-02",
    category: "News",
    image: { src: "/images/products/narwhal-steller-studio.webp", alt: "Narwhal Steller 2524 unit" },
    lead: "Narwhal Steller 2524 is now open for commercial orders across Keralam and South India.",
    body: genericBody("Narwhal Steller launch"),
    figure: { src: "/images/narwhal-steller-bg.webp", caption: "Narwhal Steller (placeholder photo)." },
  },
  {
    slug: "34000-customers",
    title: "Dubhe passes 34,000 customers",
    excerpt: "Three decades of domestic water systems, one installation at a time.",
    date: "2026-10-18",
    category: "Press",
    image: { src: "/images/richus-medium.webp", alt: "Dubhe Richus Medium filter against a sunlit wall", position: "70% 50%" },
    lead: "More than 34,000 homes, hotels and institutions now run on Dubhe systems.",
    body: genericBody("customer milestone"),
    figure: { src: "/images/richus-standard.webp", caption: "Dubhe Richus Standard (placeholder photo)." },
  },
  {
    slug: "tusker-gold-kochi-hotel",
    title: "Tusker Gold goes live at a Kochi hotel",
    excerpt: "Installed in 14 days with the property open to guests throughout.",
    date: "2026-09-30",
    category: "News",
    image: { src: "/images/tusker-gold-2026.webp", alt: "Tusker Gold unit standing in still water", position: "65% 50%" },
    lead: "A Kochi hotel replaced its old sewage setup with Tusker Gold — without closing a single room.",
    body: genericBody("Kochi hotel installation"),
    figure: { src: "/images/case-2.webp", caption: "Hotel plant room (placeholder photo)." },
  },
  {
    slug: "workshop-water-for-hospitals",
    title: "Workshop: water for hospitals",
    excerpt: "A half-day session for facility heads on domestic water and effluent at scale.",
    date: "2026-09-05",
    category: "Event",
    image: { src: "/images/industry-hospitals.webp", alt: "Surgeon washing hands at a hospital scrub sink", position: "35% 70%" },
    event: { when: "5 September 2026", city: "Ernakulam", venue: "Ernakulam (venue to be confirmed)", stand: "Seminar hall", timings: "9:30 am – 1:00 pm", tickets: "#" },
    lead: "A practical session for hospital facility teams on planning water and wastewater systems.",
    body: genericBody("hospital workshop"),
    figure: { src: "/images/case-1.webp", caption: "Treated-water sampling (placeholder photo)." },
  },
  {
    slug: "kozhikode-service-centre",
    title: "New service centre opens in Kozhikode",
    excerpt: "Faster call-outs for AMC customers across north Keralam.",
    date: "2026-08-14",
    category: "News",
    image: { src: "/images/richus-standard.webp", alt: "Dubhe Richus Standard filter against a garden wall", position: "70% 50%" },
    lead: "Customers in north Keralam can now get service visits from our new Kozhikode team.",
    body: genericBody("service centre"),
    figure: { src: "/images/products/richus-closeup.webp", caption: "Cylinder close-up (placeholder photo)." },
  },
  {
    slug: "bayaweaver-apartment-install",
    title: "Bayaweaver installed at a 60-flat community",
    excerpt: "A compact plant that fits the utility yard of a residential block.",
    date: "2026-07-22",
    category: "News",
    image: { src: "/images/bayaweaver.webp", alt: "Bayaweaver unit in a sunlit interior", position: "75% 50%" },
    lead: "A residential community replaced its septic setup with a Bayaweaver plant.",
    body: genericBody("apartment installation"),
    figure: { src: "/images/products/bayaweaver-studio.webp", caption: "Bayaweaver (placeholder photo)." },
  },
  {
    slug: "dubai-build-expo",
    title: "Meet us at the Dubai water and building expo",
    excerpt: "Our first showcase for UAE developers and facility managers.",
    date: "2026-06-10",
    category: "Event",
    image: { src: "/images/industry-malls.webp", alt: "Water feature in a commercial courtyard", position: "90% 60%" },
    event: { when: "Dates to be confirmed", city: "Dubai", venue: "Dubai World Trade Centre", stand: "To be announced", timings: "10:00 am – 6:00 pm", tickets: "#" },
    lead: "Dubhe Merak will show its wastewater line-up to UAE buyers for the first time.",
    body: genericBody("Dubai expo"),
    figure: { src: "/images/industry-factories.webp", caption: "Industrial site (placeholder photo)." },
  },
  {
    slug: "dubhe-merak-brand-launch",
    title: "Dubhe Richus grows into Dubhe Merak Pvt Ltd",
    excerpt: "Two divisions — domestic water and wastewater — under one company.",
    date: "2026-05-01",
    category: "Press",
    image: { src: "/images/pages/about-hero.webp", alt: "Water drop on a calm lake" },
    lead: "Our founding domestic-water line now sits alongside a dedicated wastewater division.",
    body: genericBody("company launch"),
    figure: { src: "/images/pages/about-story.webp", caption: "On site (placeholder photo)." },
  },
];

export const blog: Post[] = [
  {
    slug: "how-gravity-filtration-removes-iron",
    title: "How gravity filtration removes iron without added chemicals",
    excerpt: "A plain-language look at what happens inside a Dubhe Richus cylinder — and why it needs no power.",
    date: "2026-11-14",
    category: "Guides",
    readTime: "6 min read",
    image: { src: "/images/richus-standard.webp", alt: "Dubhe Richus Standard filter against a garden wall", position: "70% 50%" },
    lead: "Most household filters rely on chemicals or electricity. Dubhe Richus uses neither — just gravity, natural stone media and a manual backwash.",
    body: [
      {
        heading: "How water moves through the cylinder",
        paragraphs: [
          "Water enters the top of the cylinder and moves down through layers of graded natural stone. Iron and other dissolved metals oxidise and are trapped as the water slows, while filtered water collects at the base.",
          "Because the system is driven by gravity alone, there is nothing to plug in. Results depend on your raw-water conditions.",
        ],
      },
      {
        heading: "Why the backwash matters",
        paragraphs: ["Every 5–7 days, a short manual backwash flushes trapped particles out of the media bed. It is the only routine maintenance the system needs."],
      },
    ],
    figure: { src: "/images/richus-medium.webp", caption: "Dubhe Richus Medium (placeholder photo)." },
    quote: { text: "No added chemicals and no power — that's the whole point of the design.", by: "Dubhe engineering team" },
  },
  {
    slug: "mbr-vs-mbbr",
    title: "MBR vs MBBR: which suits your building?",
    excerpt: "The two most common treatment methods, compared for apartments and hotels.",
    date: "2026-11-08",
    category: "Wastewater",
    readTime: "5 min read",
    image: { src: "/images/tusker-gold-2026.webp", alt: "Tusker Gold unit in still water", position: "65% 50%" },
    lead: "Membrane bioreactor (MBR) and moving bed biofilm reactor (MBBR) plants both treat sewage biologically — here's how they differ.",
    body: genericBody("MBR vs MBBR"),
    figure: { src: "/images/products/tusker-gold-studio.webp", caption: "Tusker Gold (placeholder photo)." },
  },
  {
    slug: "five-minute-backwash",
    title: "The five-minute backwash, step by step",
    excerpt: "Keep your filter performing like day one with one simple routine.",
    date: "2026-10-25",
    category: "Maintenance",
    readTime: "3 min read",
    image: { src: "/images/richus-medium.webp", alt: "Dubhe Richus Medium filter", position: "70% 50%" },
    lead: "The backwash is the only routine job a Dubhe Richus system needs. Here's how to do it.",
    body: genericBody("backwash guide"),
    figure: { src: "/images/products/richus-closeup.webp", caption: "Backwash valves (placeholder photo)." },
  },
  {
    slug: "is-your-borewell-water-safe",
    title: "What's in your borewell water?",
    excerpt: "The tests every household should run, and what the results mean.",
    date: "2026-10-10",
    category: "Domestic water",
    readTime: "4 min read",
    image: { src: "/images/products/thumb-standard.webp", alt: "Dubhe Richus Standard filter" },
    lead: "Iron, turbidity and odour are the most common borewell complaints. A lab test tells you which you actually have.",
    body: genericBody("borewell testing"),
    figure: { src: "/images/case-3.webp", caption: "At home (placeholder photo)." },
  },
  {
    slug: "treated-water-reuse-explained",
    title: "Treated-water reuse, explained",
    excerpt: "How commercial sites reuse treated wastewater for flushing and landscaping.",
    date: "2026-09-22",
    category: "Guides",
    readTime: "5 min read",
    image: { src: "/images/narwhal-steller-bg.webp", alt: "Narwhal Steller on still water", position: "50% 70%" },
    lead: "Reusing treated water on site cuts freshwater demand. Here's what it takes.",
    body: genericBody("water reuse"),
    figure: { src: "/images/products/narwhal-steller-studio.webp", caption: "Narwhal Steller (placeholder photo)." },
  },
  {
    slug: "low-odour-stp",
    title: "What makes a sewage plant low-odour?",
    excerpt: "Why modern sewage plants don't have to smell — and what to ask for.",
    date: "2026-09-02",
    category: "Wastewater",
    readTime: "4 min read",
    image: { src: "/images/bayaweaver.webp", alt: "Bayaweaver unit in a sunlit interior", position: "75% 50%" },
    lead: "Enclosed treatment and the right process design keep odour where it belongs.",
    body: genericBody("odour control"),
    figure: { src: "/images/products/bayaweaver-studio.webp", caption: "Bayaweaver (placeholder photo)." },
  },
  {
    slug: "what-an-amc-visit-covers",
    title: "What an AMC visit actually covers",
    excerpt: "A walk through a typical scheduled service, start to finish.",
    date: "2026-08-18",
    category: "Maintenance",
    readTime: "4 min read",
    image: { src: "/images/commercial-2026.webp", alt: "Dubhe Richus Commercial system", position: "65% 50%" },
    lead: "Here's what our technicians check on a scheduled maintenance visit.",
    body: genericBody("AMC visit"),
    figure: { src: "/images/products/richus-design.webp", caption: "Twin cylinders (placeholder photo)." },
  },
  {
    slug: "sizing-a-plant-for-apartments",
    title: "Sizing a sewage plant for an apartment block",
    excerpt: "How flat count, occupancy and peak flow decide the right model.",
    date: "2026-07-30",
    category: "Guides",
    readTime: "6 min read",
    image: { src: "/images/industry-flats.webp", alt: "Residential treatment channel", position: "0% 100%" },
    lead: "Undersized plants struggle; oversized ones waste money. Here's how we size for residential blocks.",
    body: genericBody("plant sizing"),
    figure: { src: "/images/products/thumb-bayaweaver.webp", caption: "Bayaweaver (placeholder photo)." },
  },
  {
    slug: "hotel-water-checklist",
    title: "A water checklist for hotels",
    excerpt: "Guest floors, kitchens and pools — what each needs from your water system.",
    date: "2026-07-08",
    category: "Domestic water",
    readTime: "5 min read",
    image: { src: "/images/industry-hotels.webp", alt: "Indoor hotel pool", position: "26% 50%" },
    lead: "Hotels have several water needs at once. Here's a checklist for planning them together.",
    body: genericBody("hotel checklist"),
    figure: { src: "/images/case-2.webp", caption: "Hotel plant room (placeholder photo)." },
  },
];

export const formatDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
