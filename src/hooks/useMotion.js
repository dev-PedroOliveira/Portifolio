import { useLayoutEffect, useRef } from "react";

// Starts the page's animations on its root element and stops them all when it unmounts.
// `start` must be a stable function: start(root, signal).
// A layout effect is needed: it stops the animations before React removes the elements they measure.
export function useMotion(start) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const controller = new AbortController();
    start(ref.current, controller.signal);
    return () => controller.abort();
  }, [start]);

  return ref;
}
