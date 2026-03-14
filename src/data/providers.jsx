// src/data/providers.js
// Provider definitions — add new providers here

export const providers = {
  airalo: { name: "Airalo", color: "#FF6B35", tagline: "Most popular eSIM app worldwide", rating: 4.6 },
  holafly: { name: "Holafly", color: "#00B4D8", tagline: "Unlimited data specialists", rating: 4.5 },
  nomad: { name: "Nomad", color: "#8338EC", tagline: "Best value mid-range plans", rating: 4.4 },
  ubigi: { name: "Ubigi", color: "#06D6A0", tagline: "Flexible global coverage", rating: 4.3 },
};

// SVG logo components keyed by provider slug
export const providerLogos = {
  airalo: (s = 32) => (
    <svg width={s} height={s} viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#FF6B35" /><text x="20" y="26" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="18" fontFamily="DM Sans,sans-serif">A</text></svg>
  ),
  holafly: (s = 32) => (
    <svg width={s} height={s} viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#00B4D8" /><text x="20" y="26" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="18" fontFamily="DM Sans,sans-serif">H</text></svg>
  ),
  nomad: (s = 32) => (
    <svg width={s} height={s} viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#8338EC" /><text x="20" y="26" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="18" fontFamily="DM Sans,sans-serif">N</text></svg>
  ),
  ubigi: (s = 32) => (
    <svg width={s} height={s} viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#06D6A0" /><text x="20" y="26" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="18" fontFamily="DM Sans,sans-serif">U</text></svg>
  ),
};
