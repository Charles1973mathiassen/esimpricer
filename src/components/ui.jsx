// src/components/ui.jsx
// Small reusable UI primitives shared across pages.

import { useState } from "react";
import { I } from "./Icons.jsx";
import { providers, providerLogos } from "../data/providers.jsx";

// ── Badge ────────────────────────────────────────────────────
export function Badge({ children, color = "#40916C", bg = "rgba(64,145,108,0.1)" }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, color, background: bg, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>{children}</span>;
}

// ── Section Title ────────────────────────────────────────────
export function SectionTitle({ label, title, subtitle }) {
  return (
    <div style={{ marginBottom: 32 }}>
      {label && <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#40916C", marginBottom: 8 }}>{label}</div>}
      <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 400, color: "var(--ink)", margin: 0, fontFamily: "var(--serif)", lineHeight: 1.2 }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10, lineHeight: 1.6, maxWidth: 560 }}>{subtitle}</p>}
    </div>
  );
}

// ── FAQ Accordion Item ───────────────────────────────────────
export function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
        <span style={{ fontSize: 15, fontWeight: 500, color: "var(--ink)", paddingRight: 16 }}>{q}</span>
        <span style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", flexShrink: 0, color: "var(--muted)" }}><I.ChevDown /></span>
      </button>
      <div style={{ maxHeight: open ? 300 : 0, overflow: "hidden", transition: "max-height 0.3s ease" }}>
        <p style={{ padding: "0 0 18px", fontSize: 14, lineHeight: 1.7, color: "var(--muted)", margin: 0 }}>{a}</p>
      </div>
    </div>
  );
}

// ── Trust Signals Bar ────────────────────────────────────────
export function TrustBar() {
  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap", padding: "16px 20px", background: "var(--bg2)", borderRadius: 12, marginBottom: 28 }}>
      {["Plans compared across 4 providers", "Prices verified and updated regularly", "No extra cost — you pay the same price"].map((t, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--muted)" }}><I.Check size={14} color="#40916C" /><span>{t}</span></div>
      ))}
    </div>
  );
}

// ── Usage Filter Pills ───────────────────────────────────────
export function UsageFilter({ active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {[{ k: "all", l: "All Plans" }, { k: "light", l: "Light (≤3 GB)" }, { k: "medium", l: "Medium" }, { k: "heavy", l: "Heavy (5+ GB)" }, { k: "unlimited", l: "Unlimited" }].map(o => (
        <button key={o.k} onClick={() => onChange(o.k)} style={{
          padding: "7px 14px", borderRadius: 8,
          border: active === o.k ? "2px solid #2D6A4F" : "1px solid rgba(0,0,0,0.08)",
          background: active === o.k ? "rgba(45,106,79,0.06)" : "#fff",
          color: active === o.k ? "#2D6A4F" : "var(--muted)",
          fontSize: 13, fontWeight: active === o.k ? 600 : 400, cursor: "pointer", transition: "all 0.2s",
        }}>{o.l}</button>
      ))}
    </div>
  );
}

// ── Trip Length Selector ─────────────────────────────────────
export function TripSelector({ active, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", display: "flex", alignItems: "center", gap: 6, marginRight: 4 }}><I.Calendar /> How long is your trip?</span>
      {[{ k: null, l: "Any" }, { k: "3-5", l: "3–5 days" }, { k: "7-10", l: "7–10 days" }, { k: "14-21", l: "14–21 days" }, { k: "30+", l: "30+ days" }].map(o => (
        <button key={o.k || "any"} onClick={() => onChange(o.k)} style={{
          padding: "7px 14px", borderRadius: 8,
          border: active === o.k ? "2px solid #2D6A4F" : "1px solid rgba(0,0,0,0.08)",
          background: active === o.k ? "rgba(45,106,79,0.06)" : "#fff",
          color: active === o.k ? "#2D6A4F" : "var(--muted)",
          fontSize: 13, fontWeight: active === o.k ? 600 : 400, cursor: "pointer", transition: "all 0.2s",
        }}>{o.l}</button>
      ))}
    </div>
  );
}

// ── Sticky Mobile CTA ────────────────────────────────────────
export function StickyMobileCTA({ country, recommended }) {
  if (!recommended) return null;
  const prov = providers[recommended.provider];
  return (
    <div className="sticky-cta" style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 99, display: "none", background: "rgba(252,250,247,0.95)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(0,0,0,0.08)", padding: "12px 16px", boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#40916C", marginBottom: 2 }}>Best value for {country.name}</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", display: "flex", alignItems: "center", gap: 6 }}>
            {prov.name} – ${recommended.price.toFixed(2)}
            <span style={{ fontSize: 12, fontWeight: 400, color: "var(--muted)" }}>{recommended.data}</span>
          </div>
        </div>
        <a href={recommended.affiliateUrl || "#"} target="_blank" rel="noopener noreferrer" style={{ padding: "11px 22px", borderRadius: 10, background: "#2D6A4F", color: "#fff", fontSize: 13, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0, display: "flex", alignItems: "center", gap: 6 }}>View Deal <I.Arrow /></a>
      </div>
    </div>
  );
}
