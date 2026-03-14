// src/components/PlanCard.jsx

import { useState } from "react";
import { I } from "./Icons.jsx";
import { Badge } from "./ui.jsx";
import { providers, providerLogos } from "../data/providers.jsx";
import { getPricePerGB } from "../lib/helpers.js";

export function PlanCard({ plan, recommended, tripHighlight, animDelay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const prov = providers[plan.provider];
  const ppg = getPricePerGB(plan);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
      position: "relative", background: "#fff", borderRadius: 18, overflow: "hidden",
      border: recommended ? "2px solid #2D6A4F" : tripHighlight ? "2px solid #E9C46A" : "1px solid rgba(0,0,0,0.07)",
      transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
      transform: hovered ? "translateY(-4px)" : "translateY(0)",
      boxShadow: hovered ? "0 20px 48px rgba(0,0,0,0.1)" : recommended ? "0 4px 24px rgba(45,106,79,0.15)" : "0 1px 4px rgba(0,0,0,0.04)",
      animation: `fadeUp 0.5s ease ${animDelay}s both`,
    }}>
      {recommended && <div style={{ height: 4, background: "linear-gradient(90deg, #2D6A4F, #52B788)" }} />}
      {tripHighlight && !recommended && <div style={{ height: 4, background: "linear-gradient(90deg, #E9C46A, #F4A261)" }} />}
      <div style={{ padding: "20px 22px 22px" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap", minHeight: 24 }}>
          {recommended && <Badge color="#fff" bg="#2D6A4F"><I.Star /> Our Pick</Badge>}
          {tripHighlight && !recommended && <Badge color="#8B6914" bg="rgba(233,196,74,0.15)"><I.Calendar /> Fits your trip</Badge>}
          <Badge color={prov.color} bg={`${prov.color}12`}>{plan.bestFor}</Badge>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          {providerLogos[plan.provider](34)}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)", lineHeight: 1.2 }}>{prov.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{plan.recLine}</div>
          </div>
        </div>
        <div style={{ margin: "12px 0 16px", display: "flex", alignItems: "center", gap: 6 }}>
          <I.Signal size={12} style={{ color: "var(--muted)" }} />
          <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 500 }}>{plan.network}</span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 36, fontWeight: 800, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "-0.02em", lineHeight: 1 }}>${plan.price.toFixed(2)}</span>
          {ppg ? <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>${ppg}/GB</span> : <span style={{ fontSize: 12, color: "#2D6A4F", fontWeight: 600 }}>Unlimited</span>}
        </div>
        <div style={{ display: "flex", gap: 8, margin: "14px 0 18px" }}>
          <div style={{ flex: 1, background: "var(--bg2)", borderRadius: 10, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2, fontWeight: 600 }}>Data</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>{plan.data}</div>
          </div>
          <div style={{ flex: 1, background: "var(--bg2)", borderRadius: 10, padding: "10px 12px" }}>
            <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2, fontWeight: 600 }}>Validity</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>{plan.validity}</div>
          </div>
        </div>
        <a href={plan.affiliateUrl || "#"} target="_blank" rel="noopener noreferrer" style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%",
          padding: "13px 20px", borderRadius: 12,
          background: recommended ? "#2D6A4F" : hovered ? "#2D6A4F" : "var(--bg2)",
          color: recommended ? "#fff" : hovered ? "#fff" : "var(--ink)",
          fontSize: 14, fontWeight: 600, textDecoration: "none", transition: "all 0.25s",
          border: recommended || hovered ? "none" : "1px solid rgba(0,0,0,0.06)",
        }}>View Deal <I.ExtLink /></a>
      </div>
    </div>
  );
}
