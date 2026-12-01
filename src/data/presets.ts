import type { Preset } from "../types";

export const PRESETS: Preset[] = [
  {
    id: "personal",
    name: "Personal",
    description: "Flexible funding for life's next step",
    input: { principal: 5_00_000, annualRate: 12.5, tenureMonths: 48 },
  },
  {
    id: "home",
    name: "Home",
    description: "Longer horizon, lower rate",
    input: { principal: 50_00_000, annualRate: 8.4, tenureMonths: 240 },
  },
  {
    id: "car",
    name: "Car",
    description: "Shorter tenure, faster ownership",
    input: { principal: 8_00_000, annualRate: 9.25, tenureMonths: 60 },
  },
];
