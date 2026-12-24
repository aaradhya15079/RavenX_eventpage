import { Newspaper } from "lucide-react";
import { ravenxGalleryItems, ravenxMeta } from "../data/ravenxData";

export default function PressAndGallerySection() {
  return (
    <section id="gallery" className="rx-section" data-scene="6">
      <div className="rx-container">
        <div className="rx-section-head" data-reveal="">
          <span className="rx-eyebrow">✦ CHAPTER 05 · SNAPSHOTS &amp; PRESS ✦</span>
          <h2 className="rx-title">
            Event <span>Snapshots</span>
          </h2>
          <p className="rx-lead">
            Captured moments from RAVENX 2026 — inauguration, hackathon floor, winners,
            and panel felicitations.
          </p>
        </div>

        <article className="rx-press-feature" data-reveal="">
          <div className="rx-press-image">
            <img
              src="/images/ravenx-press-clipping.jpg"
              alt="RAVENX 2026 newspaper article: Where Women Turn Ideas into Innovation"
            />
          </div>

          <div className="rx-press-copy">
            <span className="rx-eyebrow">
              <Newspaper size={14} aria-hidden="true" />
              PRESS DISPATCH
            </span>
            <h3>&ldquo;{ravenxMeta.pressHeadline}&rdquo;</h3>
            <p>
              Featuring Campnect&apos;s session, .xyz &amp; Lovable credits, and winners
              Skyline, Masala Dosa &amp; Women in Black (WIB).
            </p>
          </div>
        </article>

        <div className="rx-gallery-grid">
          {ravenxGalleryItems.map((item) => (
            <figure key={item.id} className="rx-gallery-card">
              <div className="rx-gallery-thumb">
                <img
                  src={item.src}
                  alt={item.title}
                  decoding="async"
                  style={item.position ? { objectPosition: item.position } : undefined}
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
