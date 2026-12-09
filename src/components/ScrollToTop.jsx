import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop — Ensures smooth scroll-to-top on route change, or navigates
 * cleanly to an in-page hash target when present.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
