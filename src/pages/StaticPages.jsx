// src/pages/StaticPages.jsx

import { I } from "../components/Icons.jsx";
import { FAQItem } from "../components/ui.jsx";

export function AboutPage() {
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>
      <h1 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", marginBottom: 16, animation: "fadeUp 0.5s ease both" }}>About eSIMPricer</h1>
      <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.8, marginBottom: 24 }}>eSIMPricer is an independent eSIM comparison platform for travelers who want straightforward, honest connectivity information.</p>
      <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.8, marginBottom: 32 }}>We compare plans from Airalo, Holafly, Nomad, and Ubigi so you can find the right plan for your destination, trip length, and data needs.</p>
      <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid rgba(0,0,0,0.06)", marginBottom: 32 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: "var(--ink)", marginBottom: 16 }}>Our Principles</h3>
        {[
          { t: "Honest Comparisons", d: "Real pricing and real coverage data. No inflated claims." },
          { t: "Independent Reviews", d: "Not owned by any provider. Recommendations based on genuine value." },
          { t: "Traveler-First", d: "Every feature designed around what actual travelers need." },
        ].map((p, i) => (
          <div key={i} style={{ padding: "14px 0", borderBottom: i < 2 ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#2D6A4F", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}><I.Check size={14} color="#2D6A4F" /> {p.t}</div>
            <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6, paddingLeft: 22 }}>{p.d}</div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, opacity: 0.7 }}>Affiliate disclosure: eSIMPricer may earn a commission when you purchase through our links. This doesn't affect our rankings.</p>
    </div>
  );
}

const globalFaqs = [
  { q: "What is an eSIM?", a: "An eSIM (embedded SIM) is a digital SIM that lets you activate a data plan without a physical SIM card. Activate by scanning a QR code." },
  { q: "Does my phone support eSIM?", a: "Most iPhones from XS onward and many Androids (Samsung S20+, Pixel 3+) support eSIM. Check your phone's settings." },
  { q: "How do I install an eSIM?", a: "You'll receive a QR code. Go to cellular settings, select 'Add eSIM,' scan the code, and follow the prompts." },
  { q: "Can I keep my regular number?", a: "Yes! Your eSIM runs alongside your physical SIM. Keep your number for calls while using eSIM for data." },
  { q: "When should I activate?", a: "Install before departure. Activation begins when you connect to a local network at your destination." },
  { q: "Is eSIM cheaper than roaming?", a: "Almost always. A 5GB eSIM plan costs $10-15 vs $50+ for equivalent carrier roaming." },
  { q: "What if I run out of data?", a: "Most providers let you top up via their app. Unlimited plans may throttle speeds but won't disconnect." },
  { q: "How does eSIMPricer make money?", a: "Affiliate commissions from provider links. This doesn't affect our rankings." },
];

export function FAQPage() {
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>
      <h1 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", marginBottom: 8, animation: "fadeUp 0.5s ease both" }}>Frequently Asked Questions</h1>
      <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.6, marginBottom: 32 }}>Everything about travel eSIMs.</p>
      <div style={{ background: "#fff", borderRadius: 16, border: "1px solid rgba(0,0,0,0.06)", padding: "0 24px" }}>
        {globalFaqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
      </div>
    </div>
  );
}
