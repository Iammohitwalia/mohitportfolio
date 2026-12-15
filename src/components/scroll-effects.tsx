"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenisInstance: Lenis | null = null;

/** Smooth (inertial) scrolling for the whole site. */
export function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    lenisInstance = lenis;
    return () => {
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
  return null;
}

/** Every page change starts at the top, unless the link points at a section (#id). */
export function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.location.hash) return;
    if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

/** Fades blocks in as they enter the viewport. Blocks already on screen are left alone. */
export function RevealOnScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (reduced()) return;
    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-reveal-group] > *").forEach((el) => {
      const staggered = el.tagName === "UL" || el.tagName === "OL" || el.hasAttribute("data-stagger");
      if (staggered) targets.push(...(Array.from(el.children) as HTMLElement[]));
      else targets.push(el);
    });
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const added: HTMLElement[] = [];
    targets.forEach((el, i) => {
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      const parent = el.parentElement;
      const idx = parent ? Array.from(parent.children).indexOf(el) : i;
      el.style.setProperty("--d", `${Math.min(idx, 5) * 70}ms`);
      el.classList.add("rv");
      added.push(el);
      io.observe(el);
    });
    return () => {
      io.disconnect();
      added.forEach((el) => el.classList.remove("rv", "rv-in"));
    };
  }, [pathname]);
  return null;
}
