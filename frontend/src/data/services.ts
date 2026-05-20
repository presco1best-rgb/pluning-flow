import { Droplet, Wrench, Flame, ShowerHead, Cog, ShieldCheck } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  category: string;
  short: string;
  description: string;
  basePrice: number;
  hourlyRate: number;
  Icon: typeof Droplet;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "leak-repair",
    name: "Leak Detection & Repair",
    category: "Repair",
    short: "Find and fix hidden leaks fast.",
    description:
      "Acoustic and thermal leak detection followed by precise repair. We fix dripping faucets, slab leaks, pinhole leaks and more — minimal disruption guaranteed.",
    basePrice: 89,
    hourlyRate: 95,
    Icon: Droplet,
    features: ["Non-invasive detection", "Same-day service", "12-month warranty"],
  },
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    category: "Maintenance",
    short: "Clear blockages with hydro-jet precision.",
    description:
      "From kitchen sinks to main sewer lines — high-pressure hydro-jetting and camera inspection clear stubborn blockages without damaging your pipes.",
    basePrice: 129,
    hourlyRate: 110,
    Icon: Wrench,
    features: ["Camera inspection", "Hydro-jet equipment", "Eco-friendly"],
  },
  {
    slug: "water-heater",
    name: "Water Heater Service",
    category: "Installation",
    short: "Install, repair & maintain water heaters.",
    description:
      "Tank, tankless and heat-pump water heater installation and repair. Energy-efficient upgrades that pay for themselves over time.",
    basePrice: 249,
    hourlyRate: 120,
    Icon: Flame,
    features: ["Tank & tankless", "Energy rebates", "10-year warranty"],
  },
  {
    slug: "bathroom-remodel",
    name: "Bathroom Plumbing",
    category: "Remodel",
    short: "Showers, toilets and full remodels.",
    description:
      "Complete bathroom plumbing rework — relocate fixtures, install premium faucets, walk-in showers and smart toilets.",
    basePrice: 499,
    hourlyRate: 130,
    Icon: ShowerHead,
    features: ["Premium fixtures", "3D planning", "Licensed crew"],
  },
  {
    slug: "emergency",
    name: "24/7 Emergency Plumbing",
    category: "Emergency",
    short: "Burst pipes? We're 30 minutes away.",
    description:
      "Round-the-clock emergency response for burst pipes, flooding and gas leaks. Fixed call-out fee, no hidden charges, transparent pricing.",
    basePrice: 199,
    hourlyRate: 165,
    Icon: ShieldCheck,
    features: ["30-min response", "Flat call-out fee", "All hours, every day"],
  },
  {
    slug: "maintenance-plan",
    name: "Annual Maintenance Plan",
    category: "Plan",
    short: "Yearly inspections, priority booking.",
    description:
      "Two yearly inspections, drain cleaning, water-heater flush and priority emergency response — at one predictable monthly rate.",
    basePrice: 19,
    hourlyRate: 0,
    Icon: Cog,
    features: ["2 inspections/year", "Priority booking", "10% off all repairs"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
