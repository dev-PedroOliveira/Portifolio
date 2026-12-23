import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// New page: top, or the linked section. Same page: glide to the section. Back/forward: where the visitor was.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const positions = useRef(new Map());
  const currentKey = useRef(key);
  const previousPath = useRef(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const save = () => positions.current.set(currentKey.current, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, []);

  useLayoutEffect(() => {
    currentKey.current = key;
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    const saved = positions.current.get(key);
    if (navigation === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
      return;
    }

    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView({ behavior: samePage ? "smooth" : "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, navigation]);

  return null;
}
