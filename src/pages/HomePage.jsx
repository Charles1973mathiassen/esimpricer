// src/pages/HomePage.jsx

import { I } from "../components/Icons.jsx";
import { Badge, SectionTitle } from "../components/ui.jsx";
import { SearchBar } from "../components/SearchBar.jsx";
import { providers, providerLogos } from "../data/providers.jsx";
import { countries } from "../data/countries/index.js";
import { regions } from "../data/regions.js";

export function HomePage({ navigate }) {
  return (
    <div>
      <section style={{ padding: "80px 24px 64px", textAlign: "center", background: "linear-gradient(180deg, #F2EFE9 0%, #FCFAF7 80%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -200, left: "50%", transform: "translateX(-50%)", width: 900, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(64,145,108,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>
          <div style={{ animation: "fadeUp 0.6s ease both" }}><Badge color="#2D6A4F" bg="rgba(45,106,79,0.08)"><I.Globe /> Independent eSIM Comparison</Badge></div>
          <h1 style={{ fontSize: "clamp(32px, 6vw, 58px)", fontWeight: 400, color: "var(--ink)", margin: "24px 0 16px", lineHeight: 1.12, fontFamily: "var(--serif)", animation: "fadeUp 0.6s ease 0.1s both" }}>Find the Best eSIM<br/>for Your Destination</h1>
          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "var(--muted)", lineHeight: 1.7, maxWidth: 500, margin: "0 auto 36px", animation: "fadeUp 0.6s ease 0.2s both" }}>Compare plans from top providers. Honest pricing, real coverage data, zero fluff.</p>
          <div style={{ display: "flex", justifyContent: "center", animation: "fadeUp 0.6s ease 0.3s both" }}><SearchBar navigate={navigate} large /></div>
        </div>
      </section>

      <section style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px 8px" }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}><span style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)" }}>Top providers we compare</span></div>
        <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          {Object.entries(providers).map(([k, p]) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 20px", background: "#fff", borderRadius: 12, border: "1px solid rgba(0,0,0,0.06)" }}>
              {providerLogos[k](28)}
              <div><div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{p.name}</div><div style={{ fontSize: 11, color: "var(--muted)" }}>★ {p.rating}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px 60px" }}>
        <SectionTitle label="Popular" title="Top Destinations" subtitle="Compare eSIM plans for the world's most popular travel destinations." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {countries.filter(c => c.featured).map((c, i) => {
            const cheapest = Math.min(...c.plans.map(p => p.price));
            const pc = [...new Set(c.plans.map(p => p.provider))].length;
            return (
              <div key={c.slug} onClick={() => navigate(`/esim/${c.slug}`)} style={{ cursor: "pointer", borderRadius: 18, overflow: "hidden", background: "#fff", border: "1px solid rgba(0,0,0,0.06)", transition: "all 0.3s", animation: `fadeUp 0.5s ease ${0.08 * i}s both` }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ height: 130, background: `linear-gradient(135deg, ${regions.find(r => r.slug === c.region)?.color || "#457B9D"}25, ${regions.find(r => r.slug === c.region)?.color || "#457B9D"}08)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 52 }}>{c.emoji}</span>
                </div>
                <div style={{ padding: "16px 20px 20px" }}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: "var(--ink)", margin: "0 0 4px" }}>{c.name}</h3>
                  <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>{c.plans.length} plans · {pc} providers</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "#2D6A4F" }}>From ${cheapest.toFixed(2)}</span>
                    <span style={{ color: "var(--muted)" }}><I.ChevRight /></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 60px" }}>
        <SectionTitle label="Explore" title="Browse by Region" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {regions.map((r, i) => (
            <div key={r.slug} onClick={() => navigate(`/region/${r.slug}`)} style={{ cursor: "pointer", borderRadius: 16, padding: 24, background: `linear-gradient(135deg, ${r.color}10, ${r.color}05)`, border: `1px solid ${r.color}18`, transition: "all 0.3s", animation: `fadeUp 0.5s ease ${0.06 * i}s both` }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 10px 28px ${r.color}15`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 30, marginBottom: 10 }}>{r.emoji}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)", margin: "0 0 6px" }}>{r.name}</h3>
              <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5, margin: 0 }}>{r.description}</p>
              <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: r.color }}>Explore <I.Arrow /></div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#F2EFE9", padding: "72px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionTitle label="How it works" title="Three Steps to Stay Connected" subtitle="No contracts, no SIM swapping. Just scan and go." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {[
              { n: "1", t: "Choose your destination", d: "Search for your country or browse by region. We show every available eSIM plan.", i: <I.Map /> },
              { n: "2", t: "Compare the best plans", d: "See side-by-side pricing, data, networks, and coverage from all top providers.", i: <I.Signal size={18} /> },
              { n: "3", t: "Buy and install before you travel", d: "Click through to your chosen provider, purchase your plan, and activate your eSIM before takeoff.", i: <I.Shield /> },
            ].map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid rgba(0,0,0,0.04)", animation: `fadeUp 0.5s ease ${0.1 * i}s both` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(45,106,79,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#2D6A4F" }}>{s.i}</div>
                  <span style={{ fontSize: 32, fontWeight: 800, color: "rgba(45,106,79,0.12)", fontFamily: "var(--serif)" }}>{s.n}</span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: "var(--ink)", margin: "0 0 8px" }}>{s.t}</h3>
                <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
