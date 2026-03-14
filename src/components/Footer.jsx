// src/components/Footer.jsx

import { I } from "./Icons.jsx";
import { countries } from "../data/countries/index.js";
import { regions } from "../data/regions.js";

export function Footer({ navigate }) {
  return (
    <footer style={{ background: "#1B4332", color: "rgba(255,255,255,0.7)", padding: "64px 24px 32px", marginTop: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I.Wifi /></div>
              <span style={{ fontFamily: "var(--serif)", fontSize: 18, color: "#fff" }}>eSIMPricer</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 260 }}>Independent eSIM comparison for travelers. Real pricing, honest reviews.</p>
          </div>
          <div>
            <h4 style={{ color: "#fff", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Destinations</h4>
            {countries.map(c => <div key={c.slug} onClick={() => navigate(`/esim/${c.slug}`)} style={{ cursor: "pointer", fontSize: 13, marginBottom: 10 }}>{c.emoji} {c.name}</div>)}
          </div>
          <div>
            <h4 style={{ color: "#fff", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Regions</h4>
            {regions.slice(0, 4).map(r => <div key={r.slug} onClick={() => navigate(`/region/${r.slug}`)} style={{ cursor: "pointer", fontSize: 13, marginBottom: 10 }}>{r.emoji} {r.name}</div>)}
          </div>
          <div>
            <h4 style={{ color: "#fff", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Company</h4>
            {[["About", "/about"], ["FAQ", "/faq"]].map(([l, p]) => <div key={l} onClick={() => navigate(p)} style={{ cursor: "pointer", fontSize: 13, marginBottom: 10 }}>{l}</div>)}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12 }}>
          <span>© 2026 eSIMPricer. All rights reserved.</span>
          <span style={{ opacity: 0.5 }}>Affiliate disclosure: We may earn commissions from links on this site.</span>
        </div>
      </div>
    </footer>
  );
}
