/**
 * Initialize a lightweight, mouse-only moonlight/amethyst stardust trail
 * and return a cleanup callback. Respects prefers-reduced-motion.
 */
export function initCursorTrail() {
  if (typeof window === "undefined") return () => {};
  if (!window.matchMedia("(pointer: fine)").matches) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const glyphs = ["✦", "✧", "·", "•"];
  let lastX = 0;
  let lastY = 0;
  let lastSpawn = 0;

  const handlePointerMove = (event) => {
    const now = performance.now();
    if (now - lastSpawn < 32) return;

    const x = event.clientX;
    const y = event.clientY;
    if (Math.hypot(x - lastX, y - lastY) < 16) return;

    lastX = x;
    lastY = y;
    lastSpawn = now;

    const spark = document.createElement("span");
    spark.className = "ravenx-cursor-spark";
    spark.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    document.body.appendChild(spark);

    spark.addEventListener("animationend", () => spark.remove(), { once: true });
    window.setTimeout(() => {
      if (spark.isConnected) spark.remove();
    }, 900);
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });

  return () => {
    window.removeEventListener("pointermove", handlePointerMove);
    document
      .querySelectorAll(".ravenx-cursor-spark")
      .forEach((node) => node.remove());
  };
}

/**
 * Observe elements with [data-reveal] (including HMR-swapped nodes) and trigger
 * a subtle entrance animation without ever hiding content at opacity: 0.
 */
export function initScrollReveals() {
  if (typeof window === "undefined") return () => {};

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  const observeAll = () => {
    document
      .querySelectorAll('[data-reveal]:not([data-revealed="true"])')
      .forEach((node) => observer.observe(node));
  };

  observeAll();

  const mutationObserver = new MutationObserver(() => observeAll());
  mutationObserver.observe(document.body, { childList: true, subtree: true });

  return () => {
    mutationObserver.disconnect();
    observer.disconnect();
  };
}
