// src/lib/helpers.js
// Pure functions for data lookups and plan filtering.

import { countries } from "../data/countries/index.js";
import { regions } from "../data/regions.js";

export function getCountry(slug) {
  return countries.find((c) => c.slug === slug);
}

export function getRegion(slug) {
  return regions.find((r) => r.slug === slug);
}

export function getRegionCountries(regionSlug) {
  return countries.filter((c) => c.region === regionSlug);
}

export function filterPlans(plans, usage) {
  if (!usage || usage === "all") return plans;
  const m = {
    light: (p) => p.dataNum <= 3,
    medium: (p) => (p.dataNum > 1 && p.dataNum <= 5) || p.dataNum === 999,
    heavy: (p) => p.dataNum >= 5 || p.dataNum === 999,
    unlimited: (p) => p.dataNum === 999,
  };
  return m[usage] ? plans.filter(m[usage]) : plans;
}

export function highlightForTrip(plan, tripLength) {
  if (!tripLength) return false;
  const ranges = { "3-5": [3, 7], "7-10": [7, 15], "14-21": [14, 30], "30+": [30, 999] };
  const [min, max] = ranges[tripLength] || [0, 999];
  return plan.validityDays >= min && plan.validityDays <= max;
}

export function getPricePerGB(plan) {
  if (plan.dataNum === 999) return null;
  return (plan.price / plan.dataNum).toFixed(2);
}
