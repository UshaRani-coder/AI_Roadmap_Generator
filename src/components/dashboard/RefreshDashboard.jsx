"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RefreshDashboard() {
  const router = useRouter();

  useEffect(() => {
    function handlePopState() {
      if (window.location.pathname === "/dashboard") {
        setTimeout(() => {
          router.refresh();
        }, 100);
      }
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [router]);

  return null;
}
