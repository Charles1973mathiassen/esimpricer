// src/components/Navbar.jsx

import { useState } from "react";
import { I } from "./Icons.jsx";

export function Navbar({ navigate }) {
  const [open, setOpen] = useState(false);
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(252,250,247,0.88)", backdropFilter: "blur(24px) saturate(180%)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div onClick={() => navigate("/")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, #2D6A4F, #40916C)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><I.Wifi /></div>
          <span style={{ fontFamily: "var(--serif)", fontSize: 21, color: "var(--ink)" }}>eSIMPricer</span>
        </div>
        <div className="nav-desktop" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {[["Destinations", "/"], ["Regions", "/regions"], ["About", "/about"], ["FAQ", "/faq"]].map(([l, p]) => (
            <span key={l} onClick={() => navigate(p)} style={{ cursor: "pointer", fontSize: 14, color: "var(--muted)", fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "var(--ink)"} onMouseLeave={e => e.target.style.color = "var(--muted)"}>{l}</span>
          ))}
        </div>
        <button onClick={() => setOpen(!open)} className="nav-mobile" style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 8 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2"><path d={open ? "M18 6L6 18M6 6l12 12" : "M3 12h18M3 6h18M3 18h18"}/></svg>
        </button>
      </div>
      {open && <div style={{ padding: "16px 24px 20px", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: 18 }}>
        {[["Destinations", "/"], ["Regions", "/regions"], ["About", "/about"], ["FAQ", "/faq"]].map(([l, p]) => (
          <span key={l} onClick={() => { navigate(p); setOpen(false); }} style={{ cursor: "pointer", fontSize: 16, color: "var(--ink)", fontWeight: 500 }}>{l}</span>
        ))}
      </div>}
    </nav>
  );
}
