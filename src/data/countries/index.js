// src/data/countries/index.js
// ─────────────────────────────────────────────────────────────
// COUNTRY REGISTRY
// To add a new country:
//   1. Create a new file in this folder (e.g. france.js)
//   2. Import it below
//   3. Add it to the countries array
// That's it — routing, search, and the homepage pick it up automatically.
// ─────────────────────────────────────────────────────────────

import kenya from "./kenya.js";
import thailand from "./thailand.js";
import japan from "./japan.js";
import usa from "./usa.js";
import italy from "./italy.js";

export const countries = [kenya, thailand, japan, usa, italy];
