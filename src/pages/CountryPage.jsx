// src/pages/CountryPage.jsx

import { useState } from "react";
import { I } from "../components/Icons.jsx";
import { Badge, TrustBar, UsageFilter, TripSelector, FAQItem, StickyMobileCTA } from "../components/ui.jsx";
import { PlanCard } from "../components/PlanCard.jsx";
import { providers, providerLogos } from "../data/providers.jsx";
import { getCountry, filterPlans, highlightForTrip } from "../lib/helpers.js";

export function CountryPage({ slug, navigate }) {
  const [usage, setUsage] = useState("all");
  const [trip, setTrip] = useState(null);
  const country = getCountry(slug);
  if (!country) return <div style={{ padding: 80, textAlign: "center" }}><h2 style={{ fontFamily: "var(--serif)" }}>Country not found</h2><button onClick={() => navigate("/")} style={{ marginTop: 16, padding: "10px 24px", borderRadius: 10, background: "#2D6A4F", color: "#fff", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>Browse All</button></div>;

  const plans = filterPlans(country.plans, usage);
  const rec = country.plans.find(p => p.recommended);
  const cheap = Math.min(...country.plans.map(p => p.price));
  const pc = [...new Set(country.plans.map(p => p.provider))].length;

  return (
    <div style={{ maxWidth: 920, margin: "0 auto", padding: "32px 24px 100px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--muted)", marginBottom: 28, flexWrap: "wrap" }}>
        <span onClick={() => navigate("/")} style={{ cursor: "pointer" }}>Home</span><I.ChevRight />
        <span onClick={() => navigate(`/region/${country.region}`)} style={{ cursor: "pointer", textTransform: "capitalize" }}>{country.region.replace("-", " ")}</span><I.ChevRight />
        <span style={{ color: "var(--ink)", fontWeight: 600 }}>{country.name}</span>
      </div>

      <div style={{ marginBottom: 32, animation: "fadeUp 0.5s ease both" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
          <span style={{ fontSize: 52 }}>{country.emoji}</span>
          <div>
            <h1 style={{ fontSize: "clamp(26px, 5vw, 40px)", fontWeight: 400, color: "var(--ink)", margin: 0, fontFamily: "var(--serif)", lineHeight: 1.15 }}>Best eSIM for {country.name}</h1>
            <p style={{ fontSize: 14, color: "var(--muted)", margin: "6px 0 0", display: "flex", gap: 12, flexWrap: "wrap" }}>
              <span>{country.plans.length} plans</span><span>·</span><span>{pc} providers</span><span>·</span><span>From <strong style={{ color: "#2D6A4F" }}>${cheap.toFixed(2)}</strong></span>
            </p>
          </div>
        </div>
        <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75, maxWidth: 740 }}>{country.intro}</p>
      </div>

      <TrustBar />

      {rec && (
        <div style={{ background: "linear-gradient(135deg, #F0F9F4, #F8FBF9)", borderRadius: 18, overflow: "hidden", marginBottom: 32, border: "1px solid rgba(45,106,79,0.15)", boxShadow: "0 4px 20px rgba(45,106,79,0.08)", animation: "fadeUp 0.5s ease 0.1s both" }}>
          <div style={{ background: "linear-gradient(90deg, #2D6A4F, #40916C)", padding: "10px 24px", display: "flex", alignItems: "center", gap: 8 }}>
            <I.Zap /><span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Best Overall Value</span>
          </div>
          <div style={{ padding: "24px 24px 28px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 250 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  {providerLogos[rec.provider](38)}
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)" }}>{providers[rec.provider].name}</div>
                    <div style={{ fontSize: 13, color: "var(--muted)" }}>{rec.data} · {rec.validity} · <strong style={{ color: "var(--ink)" }}>${rec.price.toFixed(2)}</strong></div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)", display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}><I.Signal size={12} /> {rec.network}</div>
                <div style={{ fontSize: 14, color: "#3D5C4A", lineHeight: 1.65 }}><strong style={{ color: "var(--ink)" }}>Why we recommend it:</strong><br/>{rec.whyRec || rec.recLine}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ fontSize: 36, fontWeight: 800, color: "#2D6A4F", fontFamily: "var(--serif)" }}>${rec.price.toFixed(2)}</div>
                <a href={rec.affiliateUrl || "#"} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 12, background: "#2D6A4F", color: "#fff", fontSize: 15, fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 12px rgba(45,106,79,0.2)" }}>View Deal <I.Arrow /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28, animation: "fadeUp 0.5s ease 0.15s both" }}>
        <TripSelector active={trip} onChange={setTrip} />
        <div><span style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 8, display: "block" }}>Filter by data:</span><UsageFilter active={usage} onChange={setUsage} /></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 18, marginBottom: 48 }}>
        {plans.length === 0 ? <p style={{ color: "var(--muted)", fontSize: 14, gridColumn: "1 / -1", textAlign: "center", padding: 48, background: "var(--bg2)", borderRadius: 16 }}>No plans match these filters.</p>
          : plans.map((p, i) => <PlanCard key={`${p.provider}-${p.data}-${p.validity}`} plan={p} recommended={p.recommended} tripHighlight={trip && highlightForTrip(p, trip) && !p.recommended} animDelay={0.04 * i} />)}
      </div>

      <div style={{ background: "#fff", borderRadius: 18, padding: 32, marginBottom: 40, border: "1px solid rgba(0,0,0,0.06)", animation: "fadeUp 0.5s ease both" }}>
        <h3 style={{ fontSize: 20, fontWeight: 400, color: "var(--ink)", margin: "0 0 6px", fontFamily: "var(--serif)", display: "flex", alignItems: "center", gap: 10 }}><I.Signal size={18} /> Network Coverage in {country.name}</h3>
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 20, lineHeight: 1.5 }}>Most eSIM providers connect through these local networks:</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12, marginBottom: 20 }}>
          {country.networks.map((n, i) => (
            <div key={i} style={{ padding: "14px 18px", background: "var(--bg2)", borderRadius: 12, border: "1px solid rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>{n.name}</span>
                <Badge color="#457B9D" bg="rgba(69,123,157,0.1)">{n.type}</Badge>
              </div>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{n.note}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>{country.coverageNotes}</p>
      </div>

      <div style={{ marginBottom: 40, animation: "fadeUp 0.5s ease both" }}>
        <h3 style={{ fontSize: 22, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", marginBottom: 18 }}>Which Provider is Best for You?</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
          {[
            { type: "Budget Traveler", prov: "airalo", reason: "Lowest starting prices. Pay only for what you need." },
            { type: "Heavy Data User", prov: "holafly", reason: "Truly unlimited plans with no throttling." },
            { type: "Remote Worker", prov: "nomad", reason: "Best value mid-range plans for video calls." },
            { type: "Short Trip Visitor", prov: "ubigi", reason: "Flexible validity with solid coverage." },
          ].map((item, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#40916C", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>{item.type}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>{providerLogos[item.prov](24)}<span style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>{providers[item.prov].name}</span></div>
              <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.55, margin: 0 }}>{item.reason}</p>
            </div>
          ))}
        </div>
      </div>

      {country.faq.length > 0 && (
        <div style={{ animation: "fadeUp 0.5s ease both" }}>
          <h3 style={{ fontSize: 22, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", marginBottom: 18 }}>Frequently Asked Questions</h3>
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid rgba(0,0,0,0.06)", padding: "0 24px" }}>
            {country.faq.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      )}
      <StickyMobileCTA country={country} recommended={rec} />
    </div>
  );
}
