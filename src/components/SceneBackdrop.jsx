import { useEffect, useRef } from "react";
import { ravenxScenes } from "../data/ravenxData";

/**
 * Two-layer fixed cross-fading atmospheric backdrop engine (inspired by Ignix2).
 * Observes sections with [data-scene] and silky-fades between Wednesday artworks.
 */
export default function SceneBackdrop() {
  const layerRefs = useRef([]);
  const activeLayerRef = useRef(0);
  const currentSceneRef = useRef(0);

  useEffect(() => {
    const sections = document.querySelectorAll("[data-scene]");
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const visibleMap = new Map();

    const switchScene = (sceneIdx) => {
      if (sceneIdx === currentSceneRef.current || !ravenxScenes[sceneIdx]) {
        return;
      }

      const nextLayerIdx = 1 - activeLayerRef.current;
      const nextLayer = layerRefs.current[nextLayerIdx];
      const activeLayer = layerRefs.current[activeLayerRef.current];
      if (!nextLayer || !activeLayer) return;

      currentSceneRef.current = sceneIdx;
      const imageUrl = ravenxScenes[sceneIdx];

      const activate = () => {
        nextLayer.style.setProperty("--rx-scene-img", `url("${imageUrl}")`);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            nextLayer.classList.add("is-active");
            activeLayer.classList.remove("is-active");
            activeLayerRef.current = nextLayerIdx;
          });
        });
      };

      const preloader = new Image();
      preloader.onload = activate;
      preloader.onerror = activate;
      preloader.src = imageUrl;
    };

    const pickClosest = () => {
      const midY = window.innerHeight / 2;
      let best = null;
      visibleMap.forEach((bounds, el) => {
        const dist = Math.abs((bounds.top + bounds.bottom) / 2 - midY);
        if (!best || dist < best.dist) {
          best = { dist, idx: Number(el.dataset.scene) };
        }
      });
      if (best) switchScene(best.idx);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target, {
              top: entry.boundingClientRect.top,
              bottom: entry.boundingClientRect.bottom,
            });
          } else {
            visibleMap.delete(entry.target);
          }
        });
        pickClosest();
      },
      { threshold: [0, 0.15, 0.35, 0.6], rootMargin: "-12% 0px -12% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="rx-scene-stage" aria-hidden="true">
      <div
        className="rx-scene-layer is-active"
        ref={(el) => {
          layerRefs.current[0] = el;
        }}
        style={{ "--rx-scene-img": `url("${ravenxScenes[0]}")` }}
      >
        <div className="rx-scene-art" />
        <div className="rx-scene-shade" />
      </div>
      <div
        className="rx-scene-layer"
        ref={(el) => {
          layerRefs.current[1] = el;
        }}
      >
        <div className="rx-scene-art" />
        <div className="rx-scene-shade" />
      </div>
    </div>
  );
}
