export default {
  slug: "thailand", name: "Thailand", region: "asia", emoji: "🇹🇭", featured: true,
  intro: "Thailand has excellent mobile infrastructure with fast 4G/5G coverage across Bangkok, Chiang Mai, Phuket, and most tourist areas. AIS and DTAC provide the best coverage for travelers. Digital nomads will appreciate the reliable speeds for remote work, while tourists benefit from easy navigation and ride-hailing apps.",
  networks: [
    { name: "AIS", type: "5G/4G", note: "Best coverage, fastest speeds" },
    { name: "DTAC", type: "4G/LTE", note: "Strong urban coverage" },
    { name: "TrueMove H", type: "4G/LTE", note: "Good tourist area coverage" },
  ],
  coverageNotes: "Excellent 4G/LTE coverage nationwide. 5G available in Bangkok and major cities. Good coverage on popular islands like Koh Samui and Phuket. Remote mountain areas in the north may have weaker signals.",
  plans: [
    { provider: "airalo", data: "1 GB", dataNum: 1, validity: "7 days", validityDays: 7, price: 4.50, bestFor: "Budget travelers", recLine: "Cheapest option for quick trips", recommended: false, network: "AIS 4G", affiliateUrl: "https://www.airalo.com/thailand-esim" },
    { provider: "airalo", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 8.50, bestFor: "Short trips", recLine: "Good for a weekend getaway", recommended: false, network: "AIS 4G", affiliateUrl: "https://www.airalo.com/thailand-esim" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "7 days", validityDays: 7, price: 19.00, bestFor: "Unlimited data", recLine: "Best unlimited for short visits", recommended: true, whyRec: "Thailand's fast AIS 5G network paired with Holafly's truly unlimited data makes this the stress-free choice. Perfect for streaming, navigation, and video calls — no throttling, no worrying about data caps.", network: "AIS 5G/4G", affiliateUrl: "https://www.holafly.com/esim-thailand" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "30 days", validityDays: 30, price: 47.00, bestFor: "Digital nomads", recLine: "Unlimited for the full month", recommended: false, network: "AIS 5G/4G", affiliateUrl: "https://www.holafly.com/esim-thailand" },
    { provider: "nomad", data: "5 GB", dataNum: 5, validity: "15 days", validityDays: 15, price: 10.00, bestFor: "Best value for 1–2 weeks", recLine: "Excellent GB-per-dollar ratio", recommended: false, network: "DTAC 4G", affiliateUrl: "https://www.getnomad.app/esim/thailand" },
    { provider: "nomad", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 18.00, bestFor: "Remote work", recLine: "Enough for video calls and uploads", recommended: false, network: "DTAC 4G", affiliateUrl: "https://www.getnomad.app/esim/thailand" },
    { provider: "ubigi", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 11.00, bestFor: "Light use", recLine: "Flexible validity, reliable coverage", recommended: false, network: "AIS 4G", affiliateUrl: "https://www.ubigi.com/esim-thailand" },
    { provider: "ubigi", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 22.00, bestFor: "Heavy use", recLine: "Strong data for heavy users", recommended: false, network: "AIS 4G", affiliateUrl: "https://www.ubigi.com/esim-thailand" },
  ],
  faq: [
    { q: "Is eSIM available in Thailand?", a: "Yes, Thailand is very well supported by all major eSIM providers with excellent coverage through AIS, DTAC, and TrueMove H networks." },
    { q: "Is 5G available in Thailand with eSIM?", a: "Yes, 5G coverage is available in Bangkok and expanding to other major cities. AIS network offers the best 5G coverage for eSIM users." },
    { q: "Will eSIM work on Thai islands?", a: "Popular islands like Phuket, Koh Samui, and Koh Phangan have good 4G coverage. Smaller, more remote islands may have limited connectivity." },
    { q: "Which network is best in Thailand?", a: "AIS has the widest coverage and fastest speeds, especially for 5G. DTAC is a solid second choice with reliable 4G in tourist areas." },
    { q: "Do I need eSIM for Thailand or is WiFi enough?", a: "While WiFi is widely available in hotels and cafes, having an eSIM is essential for navigation, ride-hailing apps like Grab, and staying connected between locations." },
  ],
};
