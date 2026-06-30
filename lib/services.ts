import { Snowflake, Droplets, Zap, type LucideIcon } from "lucide-react";
import { images } from "./images";

export type Accent = "brand" | "ember";

export type Service = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  intro: string;
  accent: Accent;
  icon: LucideIcon;
  image: string; // images.ts key id
  items: string[];
  note?: string;
};

export const services: Service[] = [
  {
    slug: "hvac",
    name: "Heating & Cooling",
    tag: "HVAC",
    summary:
      "Furnaces, AC, heat pumps, and mini-splits — installed, repaired, and tuned for year-round comfort.",
    intro:
      "From a furnace that quits on the coldest night to an AC that can't keep up in July, our NATE-certified techs get your home comfortable again — fast. We service every major brand and quote flat-rate before any work begins.",
    accent: "brand",
    icon: Snowflake,
    image: images.hvac,
    items: [
      "Furnace repair & installation",
      "Air conditioner repair & installation",
      "Heat pump service",
      "Ductless mini-split installation",
      "Smart thermostat installation",
      "Duct cleaning & sealing",
      "Seasonal tune-ups",
    ],
    note: "We service Carrier, Trane, Lennox, Rheem, and Goodman.",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    tag: "Plumbing",
    summary:
      "Leaks, water heaters, drains, and repipes — handled cleanly with upfront, flat-rate pricing.",
    intro:
      "A leak left alone gets expensive. Our licensed plumbers find the source, fix it right, and leave your home clean — whether it's a dripping faucet, a failing water heater, or a full repipe.",
    accent: "brand",
    icon: Droplets,
    image: images.plumbing,
    items: [
      "Leak detection & repair",
      "Water heater repair & install (tank & tankless)",
      "Drain cleaning & hydro-jetting",
      "Toilet & faucet repair",
      "Garbage disposal installation",
      "Sewer line inspection & repair",
      "Repiping & sump pumps",
    ],
    note: "We don't service septic tank pumping.",
  },
  {
    slug: "electrical",
    name: "Electrical",
    tag: "Electrical",
    summary:
      "Panels, outlets, EV chargers, and whole-home safety — all to code, pulled with permits.",
    intro:
      "Sparking outlets and overloaded panels aren't worth the risk. Our licensed electricians upgrade, install, and inspect to code — so your home is safe, modern, and ready for what you plug into it.",
    accent: "ember",
    icon: Zap,
    image: images.electrical,
    items: [
      "Panel upgrades & replacement",
      "Outlet & switch installation",
      "EV charger installation",
      "Ceiling fan & lighting installation",
      "Whole-home surge protection",
      "Generator installation",
      "Wiring, rewiring & safety inspections",
    ],
    note: "All work is performed by licensed electricians and permitted to code.",
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
