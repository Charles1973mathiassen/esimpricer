// src/pages/RegionPage.jsx

import { I } from "../components/Icons.jsx";
import { SectionTitle } from "../components/ui.jsx";
import { getRegion, getRegionCountries } from "../lib/helpers.js";
import { regions } from "../data/regions.js";

export function RegionPage({ slug, navigate }) {
  const region = getRegion(slug);
  if (!region) return <div style={{ padding: 80, textAlign: "center" }}><h2>Region not found</h2></div>;
  const rc = getRegionCountries(slug);
  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--muted)", marginBottom: 24 }}><span onClick={() => navigate("/")} style={{ cursor: "pointer" }}>Home</span><I.ChevRight /><span style={{ color: "var(--ink)", fontWeight: 600 }}>{region.name}</span></div>
      <div style={{ background: `linear-gradient(135deg, ${region.color}15, ${region.color}06)`, borderRadius: 22, padding: "52px 40px", marginBottom: 40, animation: "fadeUp 0.5s ease both" }}>
        <span style={{ fontSize: 56 }}>{region.emoji}</span>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 400, color: "var(--ink)", margin: "16px 0 10px", fontFamily: "var(--serif)" }}>Best eSIMs for {region.name}</h1>
        <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.65, maxWidth: 600, margin: 0 }}>{region.description}</p>
      </div>
      {rc.length > 0 ? (
        <>
          <SectionTitle title="Available Countries" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {rc.map((c, i) => {
              const ch = Math.min(...c.plans.map(p => p.price));
              return (
                <div key={c.slug} onClick={() => navigate(`/esim/${c.slug}`)} style={{ cursor: "pointer", background: "#fff", borderRadius: 16, padding: 24, border: "1px solid rgba(0,0,0,0.06)", transition: "all 0.3s", animation: `fadeUp 0.5s ease ${0.08 * i}s both` }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.06)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
                    <span style={{ fontSize: 34 }}>{c.emoji}</span>
                    <div><h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)", margin: 0 }}>{c.name}</h3><span style={{ fontSize: 13, color: "var(--muted)" }}>{c.plans.length} plans</span></div>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5, margin: "0 0 14px" }}>{c.intro.slice(0, 110)}...</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "#2D6A4F" }}>From ${ch.toFixed(2)}</span>
                    <span style={{ color: "#40916C", display: "flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 600 }}>Compare <I.Arrow /></span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "52px 24px", background: "var(--bg2)", borderRadius: 18 }}>
          <p style={{ fontSize: 16, color: "var(--muted)", marginBottom: 16 }}>More countries in {region.name} coming soon.</p>
          <button onClick={() => navigate("/")} style={{ padding: "12px 28px", borderRadius: 10, background: "#2D6A4F", color: "#fff", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>Browse All</button>
        </div>
      )}
      <div style={{ marginTop: 48, background: "var(--bg2)", borderRadius: 16, padding: 32 }}>
        <h3 style={{ fontSize: 20, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", marginBottom: 12 }}>Traveling Across {region.name}?</h3>
        <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>Consider a regional eSIM plan. Providers like Holafly and Airalo offer multi-country plans covering most {region.name} destinations at a single price.</p>
      </div>
    </div>
  );
}

export function RegionsIndex({ navigate }) {
  // regions and getRegionCountries already imported at the top of this file
  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px" }}>
      <SectionTitle label="Explore" title="All Regions" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {regions.map((r, i) => (
          <div key={r.slug} onClick={() => navigate(`/region/${r.slug}`)} style={{ cursor: "pointer", borderRadius: 18, padding: 28, background: `linear-gradient(135deg, ${r.color}10, ${r.color}05)`, border: `1px solid ${r.color}18`, transition: "all 0.3s", animation: `fadeUp 0.5s ease ${0.07 * i}s both` }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 12px 30px ${r.color}15`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <span style={{ fontSize: 36, display: "block", marginBottom: 12 }}>{r.emoji}</span>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "var(--ink)", margin: "0 0 8px" }}>{r.name}</h3>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5, margin: "0 0 16px" }}>{r.description}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600, color: r.color }}>{getRegionCountries(r.slug).length} countries <I.Arrow /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
