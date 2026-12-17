import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Maximize2, Newspaper, X } from "lucide-react";
import { ravenxGalleryItems, ravenxMeta } from "../data/ravenxData";

const SNAPSHOT_FILTERS = [
  { key: "all", label: "All Snapshots (11)" },
  { key: "moments", label: "Event Floor (4)" },
  { key: "panel", label: "Panel & Closing (6)" },
  { key: "press", label: "Press (1)" },
];

export default function PressAndGallerySection() {
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    filter === "all"
      ? ravenxGalleryItems
      : ravenxGalleryItems.filter((item) => item.category === filter);

  const openById = useCallback((id) => {
    const idx = ravenxGalleryItems.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null
        ? null
        : (current - 1 + ravenxGalleryItems.length) % ravenxGalleryItems.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % ravenxGalleryItems.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null ? ravenxGalleryItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="rx-section" data-scene="7">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 07 · SNAPSHOTS &amp; PRESS ✦</span>
          <h2 className="rx-title">
            Event <span>Snapshots</span>
          </h2>
          <p className="rx-lead">
            Captured moments from RAVENX 2026 — inauguration, hackathon floor, winners,
            and panel felicitations.
          </p>
        </div>

        <article className="rx-press-feature" data-reveal="">
          <button
            type="button"
            className="rx-press-image-btn"
            onClick={() => openById("press-clipping")}
            aria-label="Inspect RAVENX 2026 newspaper feature in lightbox"
          >
            <img
              src="/images/ravenx-press-clipping.jpg"
              alt="RAVENX 2026 newspaper article: Where Women Turn Ideas into Innovation"
            />
            <span className="rx-press-zoom-badge">
              <Maximize2 size={13} aria-hidden="true" />
              Read Clipping
            </span>
          </button>

          <div className="rx-press-copy">
            <span className="rx-eyebrow">
              <Newspaper size={14} aria-hidden="true" />
              PRESS DISPATCH
            </span>
            <h3>&ldquo;{ravenxMeta.pressHeadline}&rdquo;</h3>
            <p>
              Featuring 135 female innovators, Campnnect&apos;s session, .xyz &amp; Lovable credits,
              and winners Skyline, Masala Dosa &amp; Women in Black (WIB).
            </p>
            <button
              type="button"
              className="rx-btn-secondary"
              onClick={() => openById("cohort-group")}
            >
              <Maximize2 size={15} aria-hidden="true" />
              <span>View Cohort Photo</span>
            </button>
          </div>
        </article>

        <div
          className="rx-sponsor-filters"
          role="tablist"
          aria-label="Filter event snapshots"
        >
          {SNAPSHOT_FILTERS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={filter === item.key}
              className={`rx-filter-btn ${filter === item.key ? "is-active" : ""}`}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rx-gallery-grid">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="rx-gallery-card"
              onClick={() => openById(item.id)}
            >
              <div className="rx-gallery-thumb">
                <img src={item.src} alt={item.title} decoding="async" />
              </div>
              <div className="rx-gallery-meta">
                <span className="rx-gallery-tag">{item.tag}</span>
                <h4>{item.title}</h4>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem &&
        createPortal(
          <div
            className="rx-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
          >
            <div
              className="rx-lightbox-dialog"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="rx-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
              >
                <X size={18} />
              </button>

              <button
                type="button"
                className="rx-lightbox-nav prev"
                onClick={showPrev}
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="rx-lightbox-media"
              />

              <button
                type="button"
                className="rx-lightbox-nav next"
                onClick={showNext}
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>

              <div className="rx-lightbox-caption">
                <h4>{activeItem.title}</h4>
                <p>{activeItem.caption}</p>
                <span className="rx-lightbox-counter">
                  {lightboxIndex + 1} / {ravenxGalleryItems.length} · ← / → OR ESC
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
