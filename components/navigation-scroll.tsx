"use client";
import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export default function NavigationScroll() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);
  useLayoutEffect(() => {
    // Keep explicit section links working, but start page navigation at the top.
    if (window.location.hash) return;
    const reset = () =>
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    reset();
    const frame = window.requestAnimationFrame(reset);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
}
