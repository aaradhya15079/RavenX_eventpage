import Lenis from "lenis";

let lenisInstance = null;
let rafId = null;

/**
 * Initialize Lenis inertial smooth scrolling (matching the ignix2 feel)
 * while respecting prefers-reduced-motion.
 */
export function initSmoothScroll() {
  if (typeof window === "undefined") return () => {};

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    return () => {};
  }

  lenisInstance = new Lenis({
    duration: 1.35,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.4,
  });

  document.documentElement.classList.add("lenis", "lenis-smooth");

  function raf(time) {
    if (lenisInstance) {
      lenisInstance.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
  }

  rafId = window.requestAnimationFrame(raf);

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
    document.documentElement.classList.remove("lenis", "lenis-smooth");
  };
}

/**
 * Smoothly scroll to a target element ID or top of page.
 */
export function scrollToTarget(targetId, offset = -96) {
  if (typeof window === "undefined") return;

  if (!targetId || targetId === "top") {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  const element = document.getElementById(targetId);
  if (!element) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset, duration: 1.2 });
  } else {
    const top =
      element.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}
