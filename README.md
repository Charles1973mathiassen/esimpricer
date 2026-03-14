# eSIMPricer — eSIM Comparison Platform

## Project Structure

```
src/
├── App.jsx                    # Root component (layout + routing)
├── lib/
│   ├── router.jsx             # History API router with hash fallback
│   └── helpers.js             # Data lookups, plan filters, price/GB calc
├── data/
│   ├── providers.jsx          # Provider definitions + SVG logos
│   ├── regions.js             # Region definitions
│   └── countries/
│       ├── index.js           # ★ Country registry (import + export)
│       ├── kenya.js           # One file per country
│       ├── thailand.js
│       ├── japan.js
│       ├── usa.js
│       └── italy.js
├── components/
│   ├── Icons.jsx              # Shared SVG icon components
│   ├── Navbar.jsx             # Sticky navigation bar
│   ├── Footer.jsx             # Site footer
│   ├── SearchBar.jsx          # Autocomplete country search
│   ├── PlanCard.jsx           # eSIM plan comparison card
│   └── ui.jsx                 # Badge, FAQItem, SectionTitle, TrustBar,
│                              #   UsageFilter, TripSelector, StickyMobileCTA
└── pages/
    ├── HomePage.jsx           # Landing page
    ├── CountryPage.jsx        # /esim/:slug — plan comparison
    ├── RegionPage.jsx         # /region/:slug + /regions index
    └── StaticPages.jsx        # /about + /faq

```

## How to Add a New Country

Adding a country requires **one new file** and **two lines** in the registry:

### 1. Create the country data file

Copy any existing country file (e.g. `src/data/countries/kenya.js`) and update the values:

```js
// src/data/countries/france.js
export default {
  slug: "france",           // URL slug → /esim/france
  name: "France",
  region: "europe",         // Must match a slug in regions.js
  emoji: "🇫🇷",
  featured: true,           // Show on homepage
  intro: "...",             // SEO intro paragraph
  networks: [
    { name: "Orange", type: "5G/4G", note: "Best nationwide coverage" },
  ],
  coverageNotes: "...",
  plans: [
    {
      provider: "airalo",   // Must match a key in providers.jsx
      data: "3 GB",
      dataNum: 3,           // Numeric value for filtering
      validity: "30 days",
      validityDays: 30,     // Numeric value for trip matching
      price: 8.00,
      bestFor: "Short trips",
      recLine: "Great for a week in Paris",
      recommended: false,   // Set ONE plan to true per country
      whyRec: "",           // Required if recommended: true
      network: "Orange 4G",
      affiliateUrl: "https://www.airalo.com/france-esim",
    },
    // ... more plans
  ],
  faq: [
    { q: "Is eSIM available in France?", a: "Yes, ..." },
  ],
};
```

### 2. Register it

Open `src/data/countries/index.js` and add two lines:

```js
import france from "./france.js";

export const countries = [kenya, thailand, japan, usa, italy, france];
```

That's it. The homepage, search bar, footer, region pages, and routing all pick up
the new country automatically.

## How to Add a New Provider

1. Add an entry to `providers` in `src/data/providers.jsx`
2. Add a logo function to `providerLogos` in the same file
3. Use the new provider key in country plan objects

## Routing

The router (`src/lib/router.jsx`) uses the History API (`pushState`/`popstate`)
when available, falling back to hash-based routing inside sandboxed iframes.
Routes are matched in `App.jsx`:

| Route              | Page           |
|--------------------|----------------|
| `/`                | HomePage       |
| `/esim/:slug`      | CountryPage    |
| `/region/:slug`    | RegionPage     |
| `/regions`         | RegionsIndex   |
| `/about`           | AboutPage      |
| `/faq`             | FAQPage        |

## Affiliate URLs

Every plan object has an `affiliateUrl` field. The PlanCard, recommendation block,
and sticky mobile CTA all link to this URL with `target="_blank"`.
