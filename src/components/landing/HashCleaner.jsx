"use client";

import { useEffect } from "react";

export default function HashCleaner() {
  useEffect(() => {
    const hero = document.getElementById("hero");

    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search,
          );
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return null;
}
