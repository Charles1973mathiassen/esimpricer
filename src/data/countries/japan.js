export default {
  slug: "japan", name: "Japan", region: "asia", emoji: "🇯🇵", featured: true,
  intro: "Japan offers world-class mobile infrastructure with blazing-fast 4G/5G coverage. NTT Docomo and SoftBank provide excellent nationwide coverage, even in rural areas and on bullet trains. Japan's data-heavy culture means you'll find seamless connectivity almost everywhere.",
  networks: [
    { name: "NTT Docomo", type: "5G/4G", note: "Best nationwide and rural coverage" },
    { name: "SoftBank", type: "5G/4G", note: "Excellent urban speeds" },
    { name: "KDDI (au)", type: "4G/LTE", note: "Strong alternative network" },
  ],
  coverageNotes: "Exceptional 4G/LTE and 5G coverage in all cities. Reliable connectivity on Shinkansen bullet trains and in Tokyo metro stations. Rural areas and mountainous regions maintain good 4G coverage thanks to Docomo's extensive network.",
  plans: [
    { provider: "airalo", data: "1 GB", dataNum: 1, validity: "7 days", validityDays: 7, price: 4.50, bestFor: "Budget travelers", recLine: "Minimum viable data for a short trip", recommended: false, network: "Docomo 4G", affiliateUrl: "https://www.airalo.com/japan-esim" },
    { provider: "airalo", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 11.50, bestFor: "Light use", recLine: "Good for maps and messaging", recommended: false, network: "Docomo 4G", affiliateUrl: "https://www.airalo.com/japan-esim" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "7 days", validityDays: 7, price: 19.00, bestFor: "Unlimited data", recLine: "Stress-free for a week in Japan", recommended: false, network: "SoftBank 5G/4G", affiliateUrl: "https://www.holafly.com/esim-japan" },
    { provider: "holafly", data: "Unlimited", dataNum: 999, validity: "15 days", validityDays: 15, price: 34.00, bestFor: "Long trips", recLine: "Best unlimited for 2-week Japan trips", recommended: true, whyRec: "Japan is a data-intensive destination — translation apps, train schedules, Google Maps, and QR payments all need constant data. Holafly's unlimited 15-day plan on SoftBank's fast network means you never think about data caps.", network: "SoftBank 5G/4G", affiliateUrl: "https://www.holafly.com/esim-japan" },
    { provider: "nomad", data: "3 GB", dataNum: 3, validity: "15 days", validityDays: 15, price: 9.00, bestFor: "Best value for 1–2 weeks", recLine: "Best price per GB in Japan", recommended: false, network: "Docomo 4G", affiliateUrl: "https://www.getnomad.app/esim/japan" },
    { provider: "nomad", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 22.00, bestFor: "Remote work", recLine: "Solid for working remotely in Japan", recommended: false, network: "Docomo 4G", affiliateUrl: "https://www.getnomad.app/esim/japan" },
    { provider: "ubigi", data: "3 GB", dataNum: 3, validity: "30 days", validityDays: 30, price: 12.00, bestFor: "Light use", recLine: "Good long-validity backup option", recommended: false, network: "Docomo 4G", affiliateUrl: "https://www.ubigi.com/esim-japan" },
    { provider: "ubigi", data: "10 GB", dataNum: 10, validity: "30 days", validityDays: 30, price: 29.00, bestFor: "Heavy use", recLine: "High-data plan for power users", recommended: false, network: "Docomo 4G", affiliateUrl: "https://www.ubigi.com/esim-japan" },
  ],
  faq: [
    { q: "Is eSIM available in Japan?", a: "Yes, Japan has excellent eSIM support with all major providers offering plans on Docomo and SoftBank networks." },
    { q: "Does eSIM work on the Shinkansen?", a: "Yes! Japan's mobile networks provide excellent coverage along all Shinkansen routes. You can stream, video call, and browse at full speed on bullet trains." },
    { q: "Which network is best in Japan?", a: "NTT Docomo has the best overall coverage, especially in rural areas. SoftBank offers excellent speeds in cities and is used by Holafly for their unlimited plans." },
    { q: "Will eSIM work in rural Japan?", a: "Yes — NTT Docomo has excellent rural coverage throughout Japan. Most eSIM providers connect to Docomo, ensuring reliable service even in countryside areas." },
    { q: "Can I use eSIM for Google Maps in Japan?", a: "Absolutely. An eSIM data connection is ideal for navigation in Japan, where street addresses can be confusing and public transit requires real-time route planning." },
  ],
};
