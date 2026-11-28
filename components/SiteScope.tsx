"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SiteScope() {
  const pathname = usePathname();

  useEffect(() => {
    const earlier = pathname.startsWith("/original");
    document.body.dataset.site = earlier ? "earlier" : "current";
  }, [pathname]);

  return null;
}
