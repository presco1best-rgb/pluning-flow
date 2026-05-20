// Default site content. Acts as the seed for the localStorage CMS.
// Every visible string, image, link, color, and SEO field on the public site
// originates from here, then is overridable from /admin.

export type IconName =
  | "Droplet" | "Wrench" | "Flame" | "ShowerHead" | "Cog" | "ShieldCheck"
  | "Award" | "Users" | "Sparkles" | "Star" | "Clock" | "ThumbsUp"
  | "Phone" | "Mail" | "MapPin";

export type ServiceContent = {
  slug: string;
  name: string;
  category: string;
  short: string;
  description: string;
  basePrice: number;
  hourlyRate: number;
  icon: IconName;
  features: string[];
  included: string[];
};

export type SiteContent = {
  brand: {
    name: string;
    tagline: string;
    logoIcon: IconName;
    /** Optional uploaded logo image (data URL or http URL). When set, replaces the icon mark. */
    logoImage: string;
    primaryNavy: string;   // HSL triplet "H S% L%"
    primaryOrange: string; // HSL triplet
  };
  socials: {
    facebook: string;
    instagram: string;
    twitter: string;
    tiktok: string;
    phone: string;
    email: string;
  };
  nav: { to: string; label: string }[];
  header: {
    ctaLabel: string;
    ctaHref: string;
    searchPlaceholder: string;
  };
  home: {
    badge: string;
    titleA: string;
    titleHighlight: string;
    titleB: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    socialProof: string;
    heroImage: string;
    badgeWarranty: { title: string; subtitle: string };
    badgeArrival: { title: string; subtitle: string };
    quickLinks: { label: string; to: string }[];
    stats: { v: string; l: string }[];
    servicesEyebrow: string;
    servicesTitle: string;
    whyEyebrow: string;
    whyTitle: string;
    whyBody: string;
    whyPoints: string[];
    whyCards: { icon: IconName; t: string; d: string }[];
    testimonialsTitle: string;
    testimonialsEyebrow: string;
    testimonials: { name: string; role: string; quote: string; rating: number }[];
    ctaTitle: string;
    ctaBody: string;
  };
  services: ServiceContent[];
  servicesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
  };
  bookPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    confirmationTitle: string;
    timeSlots: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    pillars: { icon: IconName; t: string; d: string }[];
    ctaLabel: string;
    ctaHref: string;
  };
  footer: {
    blurb: string;
    columns: { title: string; links: { label: string; to: string }[] }[];
    contact: { phone: string; email: string; address: string };
    copyright: string;
  };
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  effects: {
    bubbleCursor: boolean;
    waterFlowTransition: boolean;
  };
};

export const defaultContent: SiteContent = {
  brand: {
    name: "Pluning",
    tagline: "Master plumbers, on demand.",
    logoIcon: "Droplet",
    logoImage: "",
    primaryNavy: "217 33% 17%",
    primaryOrange: "24 94% 53%",
  },
  socials: {
    facebook: "https://facebook.com/pluningplumbing",
    instagram: "https://instagram.com/pluningplumbing",
    twitter: "https://twitter.com/pluningplumbing",
    tiktok: "https://tiktok.com/@pluningplumbing",
    phone: "(555) 010-9090",
    email: "hello@pluning.com",
  },
  nav: [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/book", label: "Book" },
    { to: "/about", label: "About" },
  ],
  header: {
    ctaLabel: "Get a quote",
    ctaHref: "/book",
    searchPlaceholder: "Search services, guides, fixes…",
  },
  home: {
    badge: "Available 24/7 across the metro area",
    titleA: "Master plumbers,",
    titleHighlight: "on your doorstep",
    titleB: "in 30 minutes.",
    subtitle:
      "Licensed technicians, flat-rate pricing, and a 12-month workmanship warranty on every job. From a dripping tap to a full repipe — we get it right the first time.",
    primaryCta: { label: "Book a visit", href: "/book" },
    secondaryCta: { label: "Explore services", href: "/services" },
    socialProof: "Loved by 12,000+ homeowners",
    heroImage: "/src/assets/hero-plumber.jpg",
    badgeWarranty: { title: "12-month warranty", subtitle: "Licensed & insured" },
    badgeArrival: { title: "28 minutes", subtitle: "Avg arrival time" },
    quickLinks: [
      { label: "Leak repair", to: "/services/leak-repair" },
      { label: "Drain cleaning", to: "/services/drain-cleaning" },
      { label: "Water heaters", to: "/services/water-heater" },
      { label: "24/7 emergency", to: "/services/emergency" },
    ],
    stats: [
      { v: "15+", l: "Years in business" },
      { v: "12k", l: "Jobs completed" },
      { v: "4.9★", l: "Google rating" },
      { v: "30m", l: "Average response" },
    ],
    servicesEyebrow: "What we fix",
    servicesTitle: "Everything plumbing,\ndone right the first time.",
    whyEyebrow: "Why Pluning",
    whyTitle: "Master-level work, plain-language pricing.",
    whyBody:
      "We hire only the top 3% of licensed plumbers in the region. Every job comes with a written quote up front, a clean-up promise, and a 12-month workmanship warranty in writing.",
    whyPoints: [
      "Up-front, flat-rate pricing — no hourly surprises",
      "Background-checked, uniformed technicians",
      "Real-time arrival updates by SMS",
      "Spotless clean-up after every visit",
    ],
    whyCards: [
      { icon: "ShieldCheck", t: "Licensed & insured", d: "Full coverage on every job" },
      { icon: "Clock", t: "On-time guarantee", d: "Or your call-out is free" },
      { icon: "ThumbsUp", t: "Satisfaction first", d: "We don't leave until you're happy" },
      { icon: "Star", t: "4.9 stars", d: "Across 2,000+ verified reviews" },
    ],
    testimonialsEyebrow: "Real customers",
    testimonialsTitle: "Splash-tested, homeowner-approved.",
    testimonials: [
      { name: "Marcus D.", role: "Homeowner · Northside", rating: 5, quote: "Booked at 9pm for a burst pipe. A technician was at my door in 22 minutes and had it fixed before midnight. Spotless cleanup. Worth every cent." },
      { name: "Priya S.", role: "Café owner · Riverside", rating: 5, quote: "Our kitchen drain backed up on a Saturday lunch rush. They hydro-jetted it and we were back open in under an hour. The price they quoted is the price we paid." },
      { name: "Jordan M.", role: "Property manager · Downtown", rating: 5, quote: "I manage 14 units and Pluning handles them all. Predictable pricing, real receipts, on-time every time. I wish every contractor ran like this." },
    ],
    ctaTitle: "Got a leak? We're already on the way.",
    ctaBody: "Book online in 60 seconds. Pay only when the job is done right.",
  },
  services: [
    {
      slug: "leak-repair",
      name: "Leak Detection & Repair",
      category: "Repair",
      short: "Find and stop hidden leaks before they wreck your floors.",
      description:
        "Acoustic and thermal-imaging leak detection followed by precise, minimal-disruption repair. Slab leaks, pinhole leaks, dripping faucets, and concealed wall leaks — diagnosed and fixed in a single visit, with the wall opened only where strictly necessary.",
      basePrice: 89,
      hourlyRate: 95,
      icon: "Droplet",
      features: ["Non-invasive detection", "Same-day repair", "12-month warranty"],
      included: [
        "Free written quote before work begins",
        "Thermal imaging & acoustic detection",
        "Premium-grade replacement parts",
        "Pressure-test verification after repair",
        "Full clean-up & debris removal",
      ],
    },
    {
      slug: "drain-cleaning",
      name: "Drain Cleaning & Hydro-Jetting",
      category: "Maintenance",
      short: "Clear stubborn blockages without harming your pipes.",
      description:
        "From kitchen sinks to main sewer lines, our 4000-PSI hydro-jetting equipment scours pipes back to bare metal — followed by a CCTV camera inspection so you can see exactly what we cleared and the condition of your line.",
      basePrice: 129,
      hourlyRate: 110,
      icon: "Wrench",
      features: ["CCTV camera inspection", "4000-PSI hydro-jet", "Eco-safe — no harsh chemicals"],
      included: [
        "Pre-clean camera diagnosis",
        "Hydro-jet of affected line",
        "Post-clean verification footage",
        "Recommendations for prevention",
        "12-month no-clog guarantee",
      ],
    },
    {
      slug: "water-heater",
      name: "Water Heater Install & Repair",
      category: "Installation",
      short: "Tank, tankless, and heat-pump — supplied, installed, warrantied.",
      description:
        "Same-day repair of failing tanks and full installation of high-efficiency tankless and heat-pump systems. We handle permits, gas/electrical hookup, and old-unit removal — and register the manufacturer warranty in your name.",
      basePrice: 249,
      hourlyRate: 120,
      icon: "Flame",
      features: ["Tank & tankless certified", "Energy rebates filed", "10-year warranty"],
      included: [
        "Old-unit removal & responsible disposal",
        "Permits filed on your behalf",
        "Gas, water & electrical hookup",
        "Combustion & leak safety check",
        "Manufacturer warranty registered",
      ],
    },
    {
      slug: "bathroom-remodel",
      name: "Bathroom Plumbing",
      category: "Remodel",
      short: "Showers, toilets, and full bathroom plumbing rework.",
      description:
        "Whether you're swapping a vanity or gutting the room to studs, our licensed crew handles relocations, rough-in, fixture install, and final commissioning — coordinated with your tile and finish contractors.",
      basePrice: 499,
      hourlyRate: 130,
      icon: "ShowerHead",
      features: ["Premium fixtures supplied", "3D pre-build planning", "Single licensed crew"],
      included: [
        "Drain & supply rough-in",
        "Vanity, toilet & shower install",
        "Pressure & leak testing",
        "Coordination with tile/finish trades",
        "Final commissioning & walkthrough",
      ],
    },
    {
      slug: "emergency",
      name: "24/7 Emergency Plumbing",
      category: "Emergency",
      short: "Burst pipe? Flooding? We're rolling in 30 minutes.",
      description:
        "Round-the-clock emergency response for burst pipes, sewer backups, gas leaks, and water-main failures. Flat call-out fee with no holiday or after-hours markup — written quote before any cutting begins.",
      basePrice: 199,
      hourlyRate: 165,
      icon: "ShieldCheck",
      features: ["30-min response", "Flat call-out fee", "Holidays included"],
      included: [
        "Live SMS dispatch with technician name",
        "On-arrival written quote",
        "Emergency shutoff & containment",
        "Permanent or temporary repair",
        "Insurance-ready report on request",
      ],
    },
    {
      slug: "maintenance-plan",
      name: "Annual Maintenance Plan",
      category: "Plan",
      short: "Two yearly inspections, priority booking, member pricing.",
      description:
        "A predictable monthly rate covers two whole-home plumbing inspections, a water-heater flush, drain-line treatment, and front-of-the-line emergency dispatch — plus 10% off any repair.",
      basePrice: 19,
      hourlyRate: 0,
      icon: "Cog",
      features: ["2 inspections/year", "Priority dispatch", "10% off all repairs"],
      included: [
        "Spring & fall whole-home inspection",
        "Annual water-heater flush",
        "Drain-line preventive treatment",
        "Member-only emergency line",
        "10% off all repair work",
      ],
    },
  ],
  servicesPage: {
    eyebrow: "Our services",
    title: "Plumbing services,\npriced honestly.",
    subtitle:
      "From a dripping tap to a full repipe — every service has a fixed call-out, a transparent hourly rate, and a 12-month warranty in writing.",
    searchPlaceholder: "Search services, fixtures, or problems…",
  },
  bookPage: {
    eyebrow: "Book a visit",
    title: "Pick a time. We'll handle the rest.",
    subtitle:
      "Real-time technician availability across the metro area. SMS confirmation in under 60 seconds, on-time guarantee or your call-out is free.",
    confirmationTitle: "You're booked!",
    timeSlots: ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"],
  },
  about: {
    eyebrow: "About Pluning",
    title: "Plumbing should feel effortless.",
    body:
      "We started Pluning in 2008 with a simple promise: hiring a plumber should be as straightforward as ordering a coffee. Honest flat-rate pricing, master-level craftsmanship, a real human on the phone — and the same technician who quoted the job is the one who finishes it. Today, our team of 40+ licensed plumbers serves over 12,000 homes and businesses across the metro area, with a 4.9-star average across more than 2,000 verified reviews.",
    pillars: [
      { icon: "Award", t: "Top 3% talent", d: "Every technician is licensed, background-checked, and continuously trained on the latest fixtures and code." },
      { icon: "Users", t: "12,000+ customers", d: "Trusted by homeowners, property managers, restaurants, and commercial sites across the region." },
      { icon: "Sparkles", t: "Spotless finish", d: "Boot covers on, drop sheets down, debris hauled away. We leave the site cleaner than we found it." },
    ],
    ctaLabel: "Book your first visit",
    ctaHref: "/book",
  },
  footer: {
    blurb:
      "Trusted, licensed plumbing professionals serving the metro area since 2008. Bonded, insured, and on-call 24/7 — every single day of the year.",
    columns: [
      {
        title: "Services",
        links: [
          { label: "Leak repair", to: "/services/leak-repair" },
          { label: "Drain cleaning", to: "/services/drain-cleaning" },
          { label: "Water heaters", to: "/services/water-heater" },
          { label: "Bathroom plumbing", to: "/services/bathroom-remodel" },
          { label: "24/7 emergency", to: "/services/emergency" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About us", to: "/about" },
          { label: "All services", to: "/services" },
          { label: "Book a visit", to: "/book" },
        ],
      },
    ],
    contact: {
      phone: "(555) 010-9090",
      email: "hello@pluning.com",
      address: "240 Pipe Street, Metro City",
    },
    copyright: "© {year} Pluning Plumbing. Licensed · Bonded · Insured.",
  },
  seo: {
    title: "Pluning — Trusted Plumbing Services in Your City",
    description:
      "24/7 expert plumbing: leak repair, drain cleaning, water heaters & emergency service. Licensed, insured, transparent pricing. Book online in 60 seconds.",
    ogTitle: "Pluning — Master plumbers, on demand",
    ogDescription:
      "Expert plumbing in 30 minutes. Transparent pricing, master craftsmanship, 24/7 emergency response.",
  },
  effects: {
    bubbleCursor: false,
    waterFlowTransition: true,
  },
};
