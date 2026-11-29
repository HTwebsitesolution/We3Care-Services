"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const selector = [
  ".w3-feature",
  ".w3-pair",
  ".w3-respite",
  ".w3-special",
  ".w3-begin",
  ".w3-audiences",
  ".w3-enquire",
  ".w3-service-head",
  ".w3-service-figure",
  ".w3-service-grid",
  ".w3-about-head",
  ".w3-about-grid",
  ".w3-index-head",
  ".w3-index-figure",
  ".w3-index-list",
  ".w3-journey-page > header",
  ".w3-journey-figure",
  ".w3-steps",
  ".w3-contact-grid",
  ".legal-page",
].join(",");

export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/original")) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = [...document.querySelectorAll<HTMLElement>(selector)];
    if (reduce) return;

    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          seen.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    const waiting: HTMLElement[] = [];
    for (const node of nodes) {
      node.classList.remove("is-in", "will-rise");
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) continue;
      node.classList.add("will-rise");
      waiting.push(node);
      seen.observe(node);
    }

    const reveal = window.setTimeout(() => {
      for (const node of waiting) node.classList.add("is-in");
    }, 2500);

    const gated = [...document.querySelectorAll<HTMLElement>(".w3-principles, .w3-on-scroll")];
    let scrolled = false;
    const release = (node: HTMLElement) => {
      node.classList.add("is-in");
      held.unobserve(node);
    };
    const held = new IntersectionObserver(
      (entries) => {
        if (!scrolled) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          release(entry.target as HTMLElement);
        }
      },
      { threshold: 0.45 },
    );
    const onScroll = () => {
      if (window.scrollY < 24) return;
      scrolled = true;
      const line = window.innerHeight * 0.78;
      for (const node of gated) {
        if (node.classList.contains("is-in")) continue;
        if (node.getBoundingClientRect().top < line) release(node);
      }
    };

    for (const node of gated) {
      node.classList.remove("is-in");
      node.classList.add("will-rise");
      held.observe(node);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(reveal);
      seen.disconnect();
      held.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
