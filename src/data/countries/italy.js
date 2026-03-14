export default {
  slug: "italy", name: "Italy", region: "europe", emoji: "🇮🇹", featured: true,
  intro: "Italy has solid 4G/LTE coverage through TIM, Vodafone, and Wind Tre. Coverage extends to most tourist areas including the Amalfi Coast, Tuscany, and the Italian islands. A European eSIM is often the best choice if you're combining Italy with other EU countries.",
  networks: [
    { name: "TIM", type: "5G/4G", note: "Largest network, best nationwide coverage" },
    { name: "Vodafone Italy", type: "4G/LTE", note: "Strong urban and tourist area coverage" },
    { name: "Wind Tre", type: "4G/LTE", note: "Decent coverage, budget-friendly" },
  ],
  coverageNotes: "Strong 4G coverage in all major cities (Rome, Milan, Florence, Venice). 5G expanding in urban centers. Good coverage along the Amalfi Coast and in Tuscany. Sardinia and Sicily have solid coverage in populated areas.",
  plans: [
    { provider: "airalo", data: "1 GB", dataNum: 1, validity: "7 days", validityDays: 7, price: 4.50, bestFor: "Budget travelers", recLine: "Quick connectivity for a weekend trip", recommended: false, network: "TIM 4G", affiliateUrl: "https://www.airalo.com/italy-esim" },
    { provider: "airalo", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 8.00, bestFor: "Short trips", recLine: "Good for a 1-week Italian trip", recommended: false, network: "TIM 4G", affiliateUrl: "https://www.airalo.com/italy-esim" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "7 days", validityDays: 7, price: 19.00, bestFor: "Unlimited data", recLine: "Unlimited for a week in Italy", recommended: false, network: "Vodafone 4G", affiliateUrl: "https://www.holafly.com/esim-italy" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "15 days", validityDays: 15, price: 34.00, bestFor: "Long trips", recLine: "Best for a 2-week Italian adventure", recommended: true, whyRec: "Italy rewards slow travel, and 15 days of unlimited data on Vodafone's reliable network means stress-free navigation through Venice's canals, uploading Amalfi Coast photos, and translating menus in Tuscan trattorias.", network: "Vodafone 4G", affiliateUrl: "https://www.holafly.com/esim-italy" },
    { provider: "nomad", data: "3 GB", dataNum: 3, validity: "15 days", validityDays: 15, price: 8.00, bestFor: "Best value for 1–2 weeks", recLine: "Incredible price for 2 weeks of data", recommended: false, network: "TIM 4G", affiliateUrl: "https://www.getnomad.app/esim/italy" },
    { provider: "nomad", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 20.00, bestFor: "Remote work", recLine: "Enough data for working remotely", recommended: false, network: "TIM 4G", affiliateUrl: "https://www.getnomad.app/esim/italy" },
    { provider: "ubigi", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 10.00, bestFor: "Light use", recLine: "Flexible validity for casual use", recommended: false, network: "TIM 4G", affiliateUrl: "https://www.ubigi.com/esim-italy" },
    { provider: "ubigi", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 24.00, bestFor: "Heavy use", recLine: "Large data pool for power users", recommended: false, network: "TIM 4G", affiliateUrl: "https://www.ubigi.com/esim-italy" },
  ],
  faq: [
    { q: "Is eSIM available in Italy?", a: "Yes, Italy is well supported by all major eSIM providers with strong coverage through TIM, Vodafone, and Wind Tre networks." },
    { q: "Will eSIM work across all of Italy?", a: "Yes — excellent coverage nationwide including Rome, Florence, Venice, the Amalfi Coast, Tuscany, and the Italian lakes." },
    { q: "Which network is best in Italy?", a: "TIM has the widest coverage nationwide. Vodafone is excellent in tourist areas. Both provide reliable 4G for eSIM users." },
    { q: "Can I use the same eSIM across Europe?", a: "Yes! Many providers offer European multi-country plans that cover Italy and 30+ other EU countries. This is ideal for multi-country European trips." },
    { q: "Is eSIM better than buying a local Italian SIM?", a: "eSIM is more convenient — activate before you land, no need to find a shop, and keep your main number active. Local SIMs may offer slightly more data for the price but require in-person purchase." },
  ],
};
