// src/App.jsx
// Root component — layout shell + route matching.
// All data, components, and pages are imported from their own modules.

import { useRouter, RouterProvider } from "./lib/router.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { Footer } from "./components/Footer.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { CountryPage } from "./pages/CountryPage.jsx";
import { RegionPage, RegionsIndex } from "./pages/RegionPage.jsx";
import { AboutPage, FAQPage } from "./pages/StaticPages.jsx";

export default function App() {
  const { path, navigate } = useRouter();

  let page;
  if (path === "/" || path === "") page = <HomePage navigate={navigate} />;
  else if (path === "/regions") page = <RegionsIndex navigate={navigate} />;
  else if (path === "/about") page = <AboutPage />;
  else if (path === "/faq") page = <FAQPage />;
  else if (path.startsWith("/esim/")) page = <CountryPage slug={path.replace("/esim/", "")} navigate={navigate} />;
  else if (path.startsWith("/region/")) page = <RegionPage slug={path.replace("/region/", "")} navigate={navigate} />;
  else page = <HomePage navigate={navigate} />;

  return (
    <RouterProvider value={{ path, navigate }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&family=DM+Serif+Display&display=swap');
        :root { --serif: 'DM Serif Display', Georgia, serif; --sans: 'DM Sans', -apple-system, sans-serif; --ink: #1B4332; --muted: #6B7F6E; --bg: #FCFAF7; --bg2: #F4F1EC; --green: #2D6A4F; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body, html { font-family: var(--sans); background: var(--bg); color: var(--ink); -webkit-font-smoothing: antialiased; }
        input::placeholder { color: #AAB5AC; }
        a { color: inherit; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) { .nav-desktop { display: none !important; } .nav-mobile { display: block !important; } .sticky-cta { display: flex !important; } }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
        button:focus-visible, a:focus-visible, input:focus-visible { outline: 2px solid var(--green); outline-offset: 2px; }
      `}</style>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar navigate={navigate} />
        <main style={{ flex: 1 }}>{page}</main>
        <Footer navigate={navigate} />
      </div>
    </RouterProvider>
  );
}
