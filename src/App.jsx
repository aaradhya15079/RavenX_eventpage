import { useEffect } from "react";
import { initSmoothScroll } from "./js/smoothScroll";
import { initCursorTrail, initScrollReveals } from "./js/effects";
import SceneBackdrop from "./components/SceneBackdrop";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import PillarsAndDomains from "./components/PillarsAndDomains";
import BlackBookAndDossier from "./components/BlackBookAndDossier";
import TimelineSection from "./components/TimelineSection";
import WinnersSection from "./components/WinnersSection";
import LeaderboardSection from "./components/LeaderboardSection";
import SponsorsSection from "./components/SponsorsSection";
import PressAndGallerySection from "./components/PressAndGallerySection";
import Footer from "./components/Footer";

const EMBERS = [
  { left: "6%", size: 4, duration: "15s", delay: "-2s", drift: "24px" },
  { left: "14%", size: 3, duration: "19s", delay: "-7s", drift: "-18px" },
  { left: "24%", size: 5, duration: "14s", delay: "-4s", drift: "30px" },
  { left: "36%", size: 3, duration: "21s", delay: "-11s", drift: "-26px" },
  { left: "48%", size: 4, duration: "17s", delay: "-6s", drift: "22px" },
  { left: "61%", size: 3, duration: "16s", delay: "-9s", drift: "-20px" },
  { left: "73%", size: 5, duration: "18s", delay: "-3s", drift: "28px" },
  { left: "84%", size: 4, duration: "15s", delay: "-13s", drift: "-22px" },
  { left: "92%", size: 3, duration: "20s", delay: "-5s", drift: "18px" },
];

function OrnamentalDivider() {
  return (
    <div className="rx-ornament-divider" aria-hidden="true">
      <span className="rx-ornament-stars">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
      </span>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const cleanupScroll = initSmoothScroll();
    const cleanupCursor = initCursorTrail();
    const cleanupReveals = initScrollReveals();

    return () => {
      cleanupReveals();
      cleanupCursor();
      cleanupScroll();
    };
  }, []);

  return (
    <div className="rx-page">
      <SceneBackdrop />

      <div className="rx-ambient-embers" aria-hidden="true">
        {EMBERS.map((ember, idx) => (
          <span
            key={idx}
            className="rx-ember"
            style={{
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              "--ember-duration": ember.duration,
              "--ember-delay": ember.delay,
              "--ember-drift": ember.drift,
            }}
          />
        ))}
      </div>

      <Navbar />

      <main>
        <HeroSection />
        <OrnamentalDivider />
        <AboutSection />
        <OrnamentalDivider />
        <PillarsAndDomains />
        <OrnamentalDivider />
        <BlackBookAndDossier />
        <OrnamentalDivider />
        <TimelineSection />
        <OrnamentalDivider />
        <WinnersSection />
        <OrnamentalDivider />
        <LeaderboardSection />
        <OrnamentalDivider />
        <SponsorsSection />
        <OrnamentalDivider />
        <PressAndGallerySection />
      </main>

      <Footer />
    </div>
  );
}
