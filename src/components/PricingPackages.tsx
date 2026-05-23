"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const visionFeatures = [
  "Brand positioning architecture built from zero",
  "Content pillars mapped to your audience's pain",
  "Niche & micro-audience gap analysis",
  "6-month custom growth roadmap",
  "Script structure & hook formatting breakdown",
  "On-camera confidence & shoot styling",
  "Full audit of what's killing your current growth",
  "Monetization funnel blueprint",
];

const dominationFeatures = [
  "25–30 psychologically hooked scripts / month",
  "Unlimited niche competitor scraping",
  "Live pro cue-directing at Salem Studio",
  "High-end cinematics & b-roll editing",
  "SEO timing & posting workflow",
  "Lead magnet funnel & DM automation",
  "Monthly data performance audits",
  "Dedicated strategist Slack access",
];function FeatureItem({ label, highlight = false }: { label: string; highlight?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        padding: "12px 0",
        borderBottom: highlight 
          ? "1px solid rgba(192, 133, 82, 0.15)" 
          : "1px solid rgba(255, 248, 240, 0.06)",
        transition: "border-color 0.3s ease",
      }}
    >
      <span
        style={{
          color: highlight ? "rgb(192, 133, 82)" : "rgba(192, 133, 82, 0.7)",
          fontSize: "11px",
          lineHeight: 1,
          marginTop: "4px",
          flexShrink: 0,
          transition: "color 0.3s ease",
        }}
      >
        ✦
      </span>
      <span
        style={{
          fontFamily: "var(--font-basic)",
          fontSize: "13.5px",
          color: highlight ? "rgb(255, 248, 240)" : "rgba(255, 248, 240, 0.75)",
          lineHeight: 1.55,
          transition: "color 0.3s ease",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function PricingPackages() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isGlobal, setIsGlobal] = useState(false);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        ".pp-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".pp-header-el",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".pp-header",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [] }
  );

  const handleWhatsApp = (msg: string) => {
    window.open(`https://wa.me/919128006318?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      style={{
        backgroundColor: "rgb(75, 46, 43)",
        position: "relative",
        overflow: "hidden",
        padding: "120px 0 140px",
      }}
    >
      <style>{`
        @keyframes pp-grain {
          0%, 100% { opacity: 0.06; }
          50% { opacity: 0.09; }
        }
        @keyframes pp-glow-pulse {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50% { opacity: 0.14; transform: scale(1.08); }
        }
        @keyframes pp-guarantee-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(192,133,82,0.5); }
          50% { box-shadow: 0 0 0 8px rgba(192,133,82,0); }
        }
        .pp-card { opacity: 0; }
        .pp-header-el { opacity: 0; }

        /* Vision Card Transitions */
        .pp-card-vision {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.4s ease,
                      background-color 0.4s ease,
                      box-shadow 0.4s ease;
        }
        .pp-card-vision:hover {
          transform: translateY(-5px);
          border-color: rgba(192, 133, 82, 0.35) !important;
          background-color: rgba(255, 248, 240, 0.06) !important;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25) !important;
        }

        /* Domination Card Transitions */
        .pp-card-domination {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.4s ease,
                      background-color 0.4s ease,
                      box-shadow 0.4s ease;
        }
        .pp-card-domination:hover {
          transform: translateY(-5px);
          border-color: rgb(215, 155, 102) !important;
          background-color: rgba(192, 133, 82, 0.09) !important;
          box-shadow: 0 25px 60px rgba(192, 133, 82, 0.22) !important;
        }

        /* CTA Vision Button Transitions */
        .pp-cta-vision {
          transition: background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .pp-cta-vision:hover {
          background-color: rgb(255, 248, 240) !important;
          border-color: rgb(255, 248, 240) !important;
          color: rgb(75, 46, 43) !important;
          transform: translateY(-2px);
        }

        /* CTA Domination Button Transitions */
        .pp-cta-dom {
          transition: background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .pp-cta-dom:hover {
          background-color: rgb(255, 248, 240) !important;
          color: rgb(75, 46, 43) !important;
          box-shadow: 0 16px 50px rgba(192, 133, 82, 0.35) !important;
          transform: translateY(-2px);
        }

        /* Currency Toggle Transitions */
        .pp-toggle-pill {
          transition: background-color 0.35s ease, color 0.35s ease;
        }
        .pp-toggle-pill:hover {
          color: rgba(255, 248, 240, 0.95) !important;
        }

        @media (max-width: 480px) {
          .pp-card {
            padding: 24px 20px !important;
          }
        }
      `}</style>

      {/* Film grain */}
      <svg aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}>
        <filter id="pp-grain-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#pp-grain-filter)" style={{ animation: "pp-grain 4s ease-in-out infinite" }} />
      </svg>

      {/* Ambient glows */}
      <div aria-hidden="true" style={{ position: "absolute", top: "-60px", right: "8%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(192,133,82,0.12) 0%, transparent 70%)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0, animation: "pp-glow-pulse 6s ease-in-out infinite" }} />
      <div aria-hidden="true" style={{ position: "absolute", bottom: "0", left: "3%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(140,90,60,0.1) 0%, transparent 70%)", filter: "blur(90px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(20px, 4vw, 60px)" }}>

        {/* ── HEADER ── */}
        <div className="pp-header" style={{ marginBottom: "72px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "32px" }}>
          <div>
            <p className="pp-header-el" style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.32em", color: "rgb(192, 133, 82)", textTransform: "uppercase", margin: "0 0 16px" }}>
              // ACQUISITION WEAPONRY
            </p>
            <h2
              className="pp-header-el"
              style={{
                fontFamily: "var(--font-tasa)",
                fontWeight: 900,
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                color: "rgb(255, 248, 240)",
                margin: 0,
              }}
            >
              PICK YOUR{" "}
              <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: 400, color: "rgb(192, 133, 82)" }}>
                WEAPON.
              </span>
            </h2>
          </div>

          {/* Currency toggle */}
          <div
            className="pp-header-el"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0",
              background: "rgba(255,248,240,0.06)",
              border: "1px solid rgba(192,133,82,0.3)",
              borderRadius: "9999px",
              padding: "4px",
              cursor: "pointer",
              userSelect: "none",
            }}
            onClick={() => setIsGlobal((v) => !v)}
          >
            {["DOMESTIC (₹)", "GLOBAL ($)"].map((label, i) => {
              const active = i === 0 ? !isGlobal : isGlobal;
              return (
                <div
                  key={label}
                  className="pp-toggle-pill"
                  style={{
                    padding: "9px 20px",
                    borderRadius: "9999px",
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 800,
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: active ? "rgb(75,46,43)" : "rgba(255, 248, 240, 0.55)",
                    backgroundColor: active ? "rgb(192,133,82)" : "transparent",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── CARDS ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* ── VISION SESSION CARD ── */}
          <div
            className="pp-card pp-card-vision"
            style={{
              borderRadius: "24px",
              border: "1px solid rgba(255, 248, 240, 0.12)",
              background: "rgba(255, 248, 240, 0.03)",
              padding: "40px",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              position: "relative",
              overflow: "hidden",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {/* Card header */}
            <div>
              <p style={{ fontFamily: "monospace", fontSize: "8.5px", letterSpacing: "0.28em", color: "rgba(255, 248, 240, 0.4)", textTransform: "uppercase", margin: "0 0 12px" }}>
                ONE SURGICAL SESSION
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={isGlobal ? "vis-g" : "vis-d"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 900,
                    fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                    color: "rgb(255, 248, 240)",
                    margin: "0 0 6px",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {isGlobal ? "$600" : "₹45K"}
                </motion.p>
              </AnimatePresence>
              <p style={{ fontFamily: "var(--font-tasa)", fontWeight: 700, fontSize: "12px", letterSpacing: "0.14em", color: "rgb(192, 133, 82)", textTransform: "uppercase", margin: 0 }}>
                Vision Session
              </p>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "rgba(255, 248, 240, 0.08)" }} />

            {/* Features */}
            <div>
              {visionFeatures.map((feat, i) => (
                <FeatureItem key={i} label={feat} />
              ))}
            </div>

            {/* CTA */}
            <button
              className="pp-cta-vision"
              onClick={() => handleWhatsApp("Hi Reiz Media, I'd like to book a Vision Session.")}
              style={{
                padding: "16px 32px",
                borderRadius: "100px",
                border: "1px solid rgba(255, 248, 240, 0.3)",
                background: "transparent",
                color: "rgba(255, 248, 240, 0.9)",
                fontFamily: "var(--font-tasa)",
                fontWeight: 800,
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                cursor: "pointer",
                width: "100%",
              }}
            >
              BOOK VISION SESSION →
            </button>
          </div>

          {/* ── DOMINATION PROTOCOL CARD ── */}
          <div
            className="pp-card pp-card-domination"
            style={{
              borderRadius: "24px",
              border: "1.5px solid rgb(192, 133, 82)",
              background: "rgba(192, 133, 82, 0.05)",
              padding: "40px",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 20px 80px rgba(192, 133, 82, 0.08)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {/* Most popular badge */}
            <div
              style={{
                position: "absolute",
                top: "28px",
                right: "28px",
                padding: "5px 14px",
                borderRadius: "100px",
                backgroundColor: "rgb(192,133,82)",
                fontFamily: "monospace",
                fontSize: "8px",
                letterSpacing: "0.2em",
                color: "rgb(75,46,43)",
                textTransform: "uppercase",
                fontWeight: 700,
              }}
            >
              PREMIUM
            </div>

            {/* Background glow */}
            <div
              style={{
                position: "absolute",
                top: "-40px",
                right: "-40px",
                width: "240px",
                height: "240px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(192,133,82,0.14) 0%, transparent 70%)",
                filter: "blur(40px)",
                pointerEvents: "none",
              }}
            />

            {/* Card header */}
            <div>
              <p style={{ fontFamily: "monospace", fontSize: "8.5px", letterSpacing: "0.28em", color: "rgb(192,133,82)", textTransform: "uppercase", margin: "0 0 12px" }}>
                THE FULL-SCALE PROTOCOL
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={isGlobal ? "dom-g" : "dom-d"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 900,
                    fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                    color: "rgb(255, 248, 240)",
                    margin: "0 0 6px",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {isGlobal ? "$5K/mo" : "₹4L/mo"}
                </motion.p>
              </AnimatePresence>
              <p style={{ fontFamily: "var(--font-tasa)", fontWeight: 700, fontSize: "12px", letterSpacing: "0.14em", color: "rgb(192, 133, 82)", textTransform: "uppercase", margin: 0 }}>
                Domination Protocol
              </p>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "rgba(192,133,82,0.3)" }} />

            {/* Features */}
            <div>
              {dominationFeatures.map((feat, i) => (
                <FeatureItem key={i} label={feat} highlight />
              ))}
            </div>

            {/* CTA */}
            <button
              className="pp-cta-dom"
              onClick={() => handleWhatsApp("Hi Reiz Media, I'm ready for the Domination Protocol.")}
              style={{
                padding: "18px 32px",
                borderRadius: "100px",
                border: "none",
                background: "rgb(192, 133, 82)",
                color: "rgb(75, 46, 43)",
                fontFamily: "var(--font-tasa)",
                fontWeight: 900,
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: "0 10px 40px rgba(192, 133, 82, 0.2)",
                width: "100%",
              }}
            >
              INITIATE DOMINATION PROTOCOL →
            </button>
          </div>
        </div>

        {/* ── GUARANTEE STRIP ── */}
        <div
          style={{
            marginTop: "48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            padding: "22px 36px",
            borderRadius: "14px",
            border: "1px solid rgba(192, 133, 82, 0.16)",
            background: "rgba(255, 248, 240, 0.02)",
            flexWrap: "wrap",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "rgb(192, 133, 82)",
              flexShrink: 0,
              animation: "pp-guarantee-pulse 2s ease-in-out infinite",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-tasa)",
              fontWeight: 800,
              fontSize: "10px",
              letterSpacing: "0.22em",
              color: "rgba(255, 248, 240, 0.5)",
              textTransform: "uppercase",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            <span style={{ color: "rgb(192, 133, 82)" }}>CONTRACTUAL 100K GUARANTEE</span> — 6 MONTHS OR WE WORK FREE — <span style={{ color: "rgb(192, 133, 82)" }}>EVERY RUPEE BACK</span>
          </p>
        </div>
      </div>
    </section>
  );
}
