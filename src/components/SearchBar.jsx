// src/components/SearchBar.jsx

import { useState, useEffect, useRef } from "react";
import { I } from "./Icons.jsx";
import { countries } from "../data/countries/index.js";
import { regions } from "../data/regions.js";

export function SearchBar({ navigate, large = false }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(-1);
  const ref = useRef();
  const filtered = query ? countries.filter(c => c.name.toLowerCase().includes(query.toLowerCase())) : countries;

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);

  const handleKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx(i => Math.min(i + 1, filtered.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx(i => Math.max(i - 1, 0)); }
    else if (e.key === "Enter" && idx >= 0 && filtered[idx]) { navigate(`/esim/${filtered[idx].slug}`); setOpen(false); setQuery(""); }
  };

  return (
    <div ref={ref} style={{ position: "relative", width: "100%", maxWidth: large ? 580 : 420 }}>
      <div style={{
        display: "flex", alignItems: "center", background: "#fff", borderRadius: large ? 16 : 12,
        border: open ? "1px solid rgba(45,106,79,0.3)" : "1px solid rgba(0,0,0,0.08)",
        padding: large ? "6px 6px 6px 20px" : "4px 4px 4px 16px",
        boxShadow: open ? "0 8px 32px rgba(0,0,0,0.12), 0 0 0 3px rgba(45,106,79,0.06)" : "0 2px 10px rgba(0,0,0,0.05)",
        transition: "all 0.3s",
      }}>
        <I.Search style={{ color: "var(--muted)", flexShrink: 0 }} />
        <input value={query} onChange={e => { setQuery(e.target.value); setOpen(true); setIdx(-1); }}
          onFocus={() => setOpen(true)} onKeyDown={handleKey}
          placeholder="Where are you traveling to?"
          style={{ flex: 1, border: "none", outline: "none", padding: large ? "14px 12px" : "10px 12px", fontSize: large ? 16 : 14, background: "transparent", color: "var(--ink)", fontFamily: "var(--sans)" }} />
        <button onClick={() => {
          const t = idx >= 0 ? filtered[idx] : filtered.length === 1 ? filtered[0] : null;
          if (t) { navigate(`/esim/${t.slug}`); setOpen(false); setQuery(""); }
        }} style={{ padding: large ? "13px 28px" : "10px 20px", borderRadius: large ? 12 : 8, background: "#2D6A4F", color: "#fff", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, flexShrink: 0 }}>Compare</button>
      </div>
      {open && <div style={{ position: "absolute", top: "100%", left: 0, right: 0, marginTop: 8, background: "#fff", borderRadius: 14, border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 16px 48px rgba(0,0,0,0.12)", overflow: "hidden", zIndex: 50, maxHeight: 320, overflowY: "auto" }}>
        {!query && <div style={{ padding: "10px 18px 6px", fontSize: 11, fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Popular destinations</div>}
        {filtered.length === 0 ? <div style={{ padding: 24, textAlign: "center", color: "var(--muted)", fontSize: 14 }}>No countries found</div>
          : filtered.map((c, i) => {
            const rn = regions.find(r => r.slug === c.region)?.name || "";
            return (
              <div key={c.slug} onClick={() => { navigate(`/esim/${c.slug}`); setOpen(false); setQuery(""); }}
                style={{ padding: "12px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "background 0.15s", background: i === idx ? "var(--bg2)" : "transparent" }}
                onMouseEnter={() => setIdx(i)}>
                <span style={{ fontSize: 22, width: 30, textAlign: "center" }}>{c.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: "var(--ink)", fontSize: 14 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{rn}</div>
                </div>
                <span style={{ fontSize: 12, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4 }}>{c.plans.length} plans <I.ChevRight /></span>
              </div>
            );
          })}
      </div>}
    </div>
  );
}
