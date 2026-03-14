// src/data/countries/kenya.js
// To add a new country: copy this file, change the data, and import it in index.js

export default {
  slug: "kenya",
  name: "Kenya",
  region: "africa",
  emoji: "🇰🇪",
  featured: true,
  intro: "Kenya offers excellent mobile coverage in Nairobi, Mombasa, and major tourist areas including the Masai Mara. Safaricom is the dominant carrier with strong 4G/LTE coverage in urban areas. Whether you're on safari, exploring the coast, or working remotely from a Nairobi café, an eSIM keeps you connected without the hassle of finding a local SIM shop.",
  networks: [
    { name: "Safaricom", type: "4G/LTE", note: "Largest network, best urban coverage" },
    { name: "Airtel Kenya", type: "4G/LTE", note: "Good secondary network, competitive pricing" },
  ],
  coverageNotes: "4G/LTE available in Nairobi, Mombasa, Kisumu, and major tourist destinations. 3G coverage extends to most populated areas. Remote safari locations may have limited connectivity — download offline maps before heading out on game drives.",
  plans: [
    { provider: "airalo", data: "1 GB", dataNum: 1, validity: "7 days", validityDays: 7, price: 4.50, bestFor: "Budget travelers", recLine: "Cheapest way to stay connected", recommended: false, network: "Safaricom 4G", affiliateUrl: "https://www.airalo.com/kenya-esim" },
    { provider: "airalo", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 11.00, bestFor: "Best value for 1–2 weeks", recLine: "Great balance of price, data, and reliability", recommended: true, whyRec: "The Airalo 3GB plan offers the best balance of price, data allowance, and network reliability in Kenya. At $3.67/GB on Safaricom's excellent 4G network, it's enough for maps, messaging, and light browsing across a multi-week trip.", network: "Safaricom 4G", affiliateUrl: "https://www.airalo.com/kenya-esim" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "7 days", validityDays: 7, price: 19.00, bestFor: "Unlimited data", recLine: "Worry-free browsing, no limits", recommended: false, network: "Safaricom 4G", affiliateUrl: "https://www.holafly.com/esim-kenya" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "15 days", validityDays: 15, price: 34.00, bestFor: "Long trips", recLine: "Best unlimited option for extended stays", recommended: false, network: "Safaricom 4G", affiliateUrl: "https://www.holafly.com/esim-kenya" },
    { provider: "nomad", data: "1 GB", dataNum: 1, validity: "7 days", validityDays: 7, price: 5.00, bestFor: "Budget travelers", recLine: "Solid budget alternative", recommended: false, network: "Airtel Kenya 4G", affiliateUrl: "https://www.getnomad.app/esim/kenya" },
    { provider: "nomad", data: "5 GB", dataNum: 5, validity: "30 days", validityDays: 30, price: 15.00, bestFor: "Remote work", recLine: "Enough data for video calls and uploads", recommended: false, network: "Safaricom 4G", affiliateUrl: "https://www.getnomad.app/esim/kenya" },
    { provider: "ubigi", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 13.00, bestFor: "Light use", recLine: "Reliable with good network selection", recommended: false, network: "Safaricom 4G", affiliateUrl: "https://www.ubigi.com/esim-kenya" },
    { provider: "ubigi", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 26.00, bestFor: "Heavy use", recLine: "Best for data-heavy travelers", recommended: false, network: "Safaricom 4G", affiliateUrl: "https://www.ubigi.com/esim-kenya" },
  ],
  faq: [
    { q: "Is eSIM available in Kenya?", a: "Yes, eSIM works well in Kenya. All major international eSIM providers support Kenya with coverage through Safaricom and Airtel Kenya networks." },
    { q: "Does eSIM work on safari in Kenya?", a: "Coverage in popular safari parks like Masai Mara and Amboseli is limited. You'll have connectivity in lodges and camps near cell towers, but expect gaps during game drives. Download offline maps before your safari." },
    { q: "Which network is best in Kenya?", a: "Safaricom is the best network in Kenya with the widest 4G/LTE coverage. Most eSIM providers connect to Safaricom by default." },
    { q: "Can I use eSIM in rural areas of Kenya?", a: "Urban areas and major tourist destinations have strong 4G. Rural and remote areas typically have 3G or limited coverage. Safaricom has the widest rural reach." },
    { q: "Can I use eSIM for M-Pesa?", a: "eSIM data plans provide internet access only. M-Pesa and other mobile money services require a local SIM with a Kenyan phone number." },
  ],
};
