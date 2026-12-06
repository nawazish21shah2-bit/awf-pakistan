"use client";

import React, { useEffect, useState, useTransition } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isNavigating, setIsNavigating] = useState(false);
  const [, startTransition] = useTransition();

  // Reset bar on navigation complete
  useEffect(() => {
    setIsNavigating(false);
  }, [pathname, searchParams]);

  // Intercept clicks on links and buttons that navigate
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button");
      if (!target) return;

      // Check if it's an internal link
      if (target.tagName.toLowerCase() === "a") {
        const anchor = target as HTMLAnchorElement;
        const href = anchor.getAttribute("href");
        const isExternal = anchor.target === "_blank" || anchor.rel?.includes("external") || href?.startsWith("http") || href?.startsWith("mailto:") || href?.startsWith("tel:");
        
        if (href && !isExternal && !href.startsWith("#")) {
          // If navigating to a different page/search param
          const currentUrl = window.location.pathname + window.location.search;
          if (href !== currentUrl) {
            startTransition(() => {
              setIsNavigating(true);
            });
          }
        }
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  if (!isNavigating) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none h-1 bg-gradient-to-r from-accent via-accent-soft to-accent animate-[pulse_1s_infinite] shadow-[0_1px_6px_rgba(217,119,6,0.6)]"
    >
      <div className="h-full w-full bg-accent animate-[indeterminate_1.5s_infinite_linear]" />
    </div>
  );
}
