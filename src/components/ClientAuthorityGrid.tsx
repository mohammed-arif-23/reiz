"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Creator {
  handle: string;
  niche: string;
  views: string;
  imageSeed: string;
}

const creators: Creator[] = [
  { handle: "@rajneeshupreti", niche: "Finance & Wealth", views: "15M", imageSeed: "rajneesh" },
  { handle: "@mazedarfinance", niche: "Market Intelligence", views: "34M", imageSeed: "mazedar" },
  { handle: "@abhy.advisory", niche: "Business Strategy", views: "8M", imageSeed: "abhy" },
  { handle: "@rahul.careers", niche: "Career Growth", views: "12M", imageSeed: "rahul" },
  { handle: "@muskanarrates", niche: "Storytelling", views: "18M", imageSeed: "muskan" },
  { handle: "@astrologerdivapratihast", niche: "Spiritual Authority", views: "25M", imageSeed: "astrodiva" },
  { handle: "@namastro.app", niche: "Astrology Tech", views: "41M", imageSeed: "namastro" },
];

function AudioWaveform() {
  const bars = [3, 5, 8, 12, 9, 6, 11, 7, 4, 10, 8, 5];
  return (
    <svg width="64" height="24" viewBox="0 0 64 24" fill="none" style={{ willChange: "opacity" }}>
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={i * 5 + 1}
          y={12 - h}
          width={3}
          height={h * 2}
          rx={1.5}
          fill="rgb(192, 133, 82)"
          animate={{ height: [h * 2, (h * 2 * (0.4 + Math.random() * 0.8)), h * 2], y: [12 - h, 12 - h * (0.4 + Math.random() * 0.8), 12 - h] }}
          transition={{
            repeat: Infinity,
            duration: 0.4 + i * 0.06,
            ease: "easeInOut",
            delay: i * 0.04,
          }}
          style={{ willChange: "transform, height" }}
        />
      ))}
    </svg>
  );
}

function CreatorCard({ creator }: { creator: Creator }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex-none overflow-hidden cursor-pointer"
      style={{
        width: "clamp(280px, 80vw, 320px)",
        height: "clamp(420px, 70vh, 480px)",
        borderRadius: 20,
        willChange: "transform",
        background: "rgb(75, 46, 43)",
      }}
    >
      {/* Portrait image */}
      <motion.img
        src={`https://picsum.photos/seed/${creator.imageSeed}/400/600`}
        alt={creator.handle}
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          willChange: "transform",
        }}
      />

      {/* Bottom image overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "70%",
          background: "linear-gradient(to top, rgb(75, 46, 43) 0%, transparent 100%)",
          zIndex: 1,
        }}
      />

      {/* Niche tag — top right */}
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          zIndex: 3,
          background: "rgb(192, 133, 82)",
          color: "rgb(75, 46, 43)",
          fontFamily: "var(--font-tasa)",
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          padding: "4px 10px",
          borderRadius: 999,
        }}
      >
        {creator.niche}
      </div>

      {/* Handle — bottom left */}
      <div
        style={{
          position: "absolute",
          bottom: 22,
          left: 20,
          zIndex: 3,
          fontFamily: "var(--font-tasa)",
          fontWeight: 700,
          fontSize: 15,
          color: "rgb(255, 248, 240)",
          letterSpacing: "0.01em",
        }}
      >
        {creator.handle}
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(75, 46, 43, 0.62)",
              zIndex: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              willChange: "opacity",
            }}
          >
            {/* Views stat */}
            <div
              style={{
                fontFamily: "var(--font-tasa)",
                fontWeight: 900,
                fontSize: 72,
                color: "rgb(255, 248, 240)",
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              {creator.views}
            </div>
            <div
              style={{
                fontFamily: "var(--font-tasa)",
                fontWeight: 700,
                fontSize: 9,
                color: "rgb(140, 90, 60)",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                marginTop: 6,
                marginBottom: 20,
              }}
            >
              ORGANIC VIEWS
            </div>

            {/* Waveform */}
            <AudioWaveform />
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW REEL link */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22, delay: 0.08 }}
            style={{
              position: "absolute",
              bottom: 22,
              right: 20,
              zIndex: 5,
              fontFamily: "var(--font-tasa)",
              fontWeight: 700,
              fontSize: 10,
              color: "rgb(192, 133, 82)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              willChange: "opacity, transform",
            }}
          >
            VIEW REEL →
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grain overlay */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 6, pointerEvents: "none", opacity: 0.07 }}
        aria-hidden="true"
      >
        <filter id={`grain-card-${creator.imageSeed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-card-${creator.imageSeed})`} />
      </svg>
    </motion.div>
  );
}

export default function ClientAuthorityGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!trackRef.current || !sectionRef.current || !progressFillRef.current) return;

      const track = trackRef.current;
      const fill = progressFillRef.current;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      const scrollTween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(fill, { width: `${self.progress * 100}%` });
          },
        },
      });

      return () => {
        scrollTween.scrollTrigger?.kill();
        scrollTween.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <div
      ref={sectionRef}
      style={{
        background: "rgb(75, 46, 43)",
        position: "relative",
        willChange: "transform",
        overflow: "hidden",
      }}
    >
      {/* Grain overlay */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", opacity: 0.07 }}
        aria-hidden="true"
      >
        <filter id="grain-section">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-section)" />
      </svg>

      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "10%",
          width: 600,
          height: 600,
          background: "rgb(192, 133, 82)",
          opacity: 0.04,
          borderRadius: "50%",
          filter: "blur(120px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Section Header */}
      <div
        style={{
          paddingTop: 80,
          paddingBottom: 48,
          paddingLeft: "clamp(24px, 5vw, 80px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-tasa)",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgb(140, 90, 60)",
            marginBottom: 16,
          }}
        >
          // CLIENT TRANSFORMATIONS
        </p>
        <h2
          style={{
            fontFamily: "var(--font-tasa)",
            fontWeight: 900,
            fontSize: "clamp(28px, 5vw, 56px)",
            color: "rgb(255, 248, 240)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          THEY SHOWED UP.
          <br />
          WE MADE THEM UNDENIABLE.
        </h2>
        <p
          style={{
            fontFamily: "var(--font-basic)",
            fontSize: 15,
            color: "rgb(140, 90, 60)",
            maxWidth: 480,
          }}
        >
          A curated portfolio of creators we turned into category kings.
        </p>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        style={{
          display: "flex",
          gap: 20,
          paddingLeft: "clamp(24px, 5vw, 80px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
          paddingBottom: 24,
          willChange: "transform",
          position: "relative",
          zIndex: 2,
        }}
      >
        {creators.map((c) => (
          <CreatorCard key={c.handle} creator={c} />
        ))}
      </div>

      {/* Progress bar */}
      <div
        style={{
          padding: "20px clamp(24px, 5vw, 80px) 40px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: "100%",
            height: 1,
            background: "rgba(140, 90, 60, 0.25)",
            opacity: 0.2,
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            ref={progressFillRef}
            style={{
              height: "100%",
              width: "0%",
              background: "rgb(192, 133, 82)",
              borderRadius: 999,
              willChange: "width",
            }}
          />
        </div>
      </div>
    </div>
  );
}
