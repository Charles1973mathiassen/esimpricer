export default {
  slug: "usa", name: "United States", region: "north-america", emoji: "🇺🇸", featured: true,
  intro: "The USA has extensive 4G/5G coverage through T-Mobile, AT&T, and Verizon. Urban areas have excellent speeds, while national parks and very rural areas can have coverage gaps. An eSIM is ideal for international visitors who need reliable data across the country.",
  networks: [
    { name: "T-Mobile", type: "5G/4G", note: "Widest eSIM compatibility, best value" },
    { name: "AT&T", type: "5G/4G", note: "Strong urban and suburban coverage" },
    { name: "Verizon", type: "5G/4G", note: "Premium coverage, limited eSIM availability" },
  ],
  coverageNotes: "Excellent 5G and 4G coverage in cities and suburbs. Interstate highways generally well covered. National parks and very rural areas may have limited service. T-Mobile has the widest eSIM compatibility among US carriers.",
  plans: [
    { provider: "airalo", data: "1 GB", dataNum: 1, validity: "7 days", validityDays: 7, price: 4.50, bestFor: "Budget travelers", recLine: "Bare minimum for a short trip", recommended: false, network: "T-Mobile 4G", affiliateUrl: "https://www.airalo.com/united-states-esim" },
    { provider: "airalo", data: "5 GB", dataNum: 5, validity: "30 days", validityDays: 30, price: 16.00, bestFor: "Medium use", recLine: "Good for a 1–2 week vacation", recommended: false, network: "T-Mobile 5G/4G", affiliateUrl: "https://www.airalo.com/united-states-esim" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "7 days", validityDays: 7, price: 19.00, bestFor: "Unlimited data", recLine: "Best unlimited for short US visits", recommended: true, whyRec: "The US is a data-hungry destination — ride-sharing, maps, and streaming all add up fast. Holafly's unlimited 7-day plan on T-Mobile's 5G network gives you complete freedom without worrying about overages.", network: "T-Mobile 5G/4G", affiliateUrl: "https://www.holafly.com/esim-united-states" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "30 days", validityDays: 30, price: 47.00, bestFor: "Long trips", recLine: "Full month of unlimited US data", recommended: false, network: "T-Mobile 5G/4G", affiliateUrl: "https://www.holafly.com/esim-united-states" },
    { provider: "nomad", data: "5 GB", dataNum: 5, validity: "30 days", validityDays: 30, price: 13.00, bestFor: "Best value for 1–2 weeks", recLine: "Best price per GB in the USA", recommended: false, network: "T-Mobile 4G", affiliateUrl: "https://www.getnomad.app/esim/united-states" },
    { provider: "nomad", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 23.00, bestFor: "Remote work", recLine: "Good for working from the road", recommended: false, network: "T-Mobile 5G/4G", affiliateUrl: "https://www.getnomad.app/esim/united-states" },
    { provider: "ubigi", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 14.00, bestFor: "Light use", recLine: "Reliable T-Mobile coverage", recommended: false, network: "T-Mobile 4G", affiliateUrl: "https://www.ubigi.com/esim-united-states" },
    { provider: "ubigi", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 29.00, bestFor: "Heavy use", recLine: "Large data allowance for power users", recommended: false, network: "T-Mobile 5G/4G", affiliateUrl: "https://www.ubigi.com/esim-united-states" },
  ],
  faq: [
    { q: "Is eSIM available in the United States?", a: "Yes, the US is one of the best-supported eSIM destinations with excellent coverage through T-Mobile and AT&T networks." },
    { q: "Which US network do eSIMs connect to?", a: "Most eSIM providers in the US connect to T-Mobile's network, which offers excellent 5G and 4G coverage nationwide. Some premium plans may also access AT&T." },
    { q: "Will eSIM work in US national parks?", a: "Coverage varies by park. Major parks like Yellowstone and Yosemite have limited coverage near visitor centers. Remote backcountry areas will have no service." },
    { q: "Do Canadians need a US eSIM?", a: "An eSIM can save you significant roaming charges. Even with Canadian roaming plans, a local US eSIM often provides better speeds and reliability at a fraction of the cost." },
  ],
};
