// src/lib/router.jsx
// Lightweight router using the History API (pushState/popstate).
// Falls back to hash routing when running inside sandboxed iframes
// where pushState throws (e.g. Claude artifacts, CodeSandbox embeds).

import { useState, useEffect, useCallback, createContext, useContext } from "react";

// Detect whether pushState is usable
let usePushState = true;
try {
  // Some sandboxed iframes block pushState with a SecurityError
  window.history.replaceState(null, "", window.location.href);
} catch {
  usePushState = false;
}

function readPath() {
  if (usePushState) {
    return window.location.pathname || "/";
  }
  return window.location.hash.slice(1) || "/";
}

export function useRouter() {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const onNav = () => setPath(readPath());
    if (usePushState) {
      window.addEventListener("popstate", onNav);
    } else {
      window.addEventListener("hashchange", onNav);
    }
    return () => {
      if (usePushState) {
        window.removeEventListener("popstate", onNav);
      } else {
        window.removeEventListener("hashchange", onNav);
      }
    };
  }, []);

  const navigate = useCallback((to) => {
    if (usePushState) {
      window.history.pushState(null, "", to);
      setPath(to);
    } else {
      window.location.hash = to;
    }
    window.scrollTo(0, 0);
  }, []);

  return { path, navigate };
}

// Optional context so deeply-nested components can navigate without prop drilling
const RouterCtx = createContext({ path: "/", navigate: () => {} });
export const RouterProvider = RouterCtx.Provider;
export const useNavigate = () => useContext(RouterCtx).navigate;
