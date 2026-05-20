import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to top whenever the route changes. */
export const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    // Defer past route render so layout is in place.
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
};
