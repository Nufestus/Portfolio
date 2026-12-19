"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function PageMotion() {
  const pathname = usePathname();
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.06 },
    );
    elements.forEach((element) => observer.observe(element));
    function onPreferenceChange() {
      if (media.matches)
        document.documentElement.classList.remove("motion-ready");
    }
    media.addEventListener("change", onPreferenceChange);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", onPreferenceChange);
      document.documentElement.classList.remove("motion-ready");
    };
  }, [pathname]);
  return null;
}
