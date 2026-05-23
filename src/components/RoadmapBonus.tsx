"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PHASES = [
  {
    num: "01",
    phaseLabel: "PHASE I: SURGICAL POSITIONING",
    title: "Position you so precisely, your niche feels claimed.",
    desc: "We audit your current presence, extract your authority angle, and build the positioning framework your competitors will spend years trying to copy.",
    deliverable: "Positioning Protocol + Content Pillar Architecture",
    details: ["Competitor Gap Audit", "Authority Vector Mapping", "Hook Framework Alignment", "Sovereign Notion Setup"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="1.5" />
        <line x1="14" y1="2" x2="14" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="14" y1="22" x2="14" y2="26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="2" y1="14" x2="6" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="22" y1="14" x2="26" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02",
    phaseLabel: "PHASE II: THE 100K PIPELINE",
    title: "Scale to 100K. On record. Or we pay.",
    desc: "Execute the script vault, the high-end editorial systems, and the algorithmic timing. 6 months of consistent compound growth — tracked weekly.",
    deliverable: "100K Follower Retainer Contract (Signed & Sealed)",
    details: ["25–30 Custom Scripts / month", "Guided Salem Studio Shoot Days", "Peak-Hour Metadata Launch", "Retention LUT Color Grading"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <polyline points="4,20 10,12 16,16 24,6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="20,6 24,6 24,10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "03",
    phaseLabel: "PHASE III: MONETIZATION PROTOCOL",
    title: "Turn the audience into a high-ticket revenue engine.",
    desc: "Sleek DM automations, bespoke elite lead funnels, product launches, and private consulting pipelines.",
    deliverable: "Monetization Blueprint + Automated Sovereign Funnels",
    details: ["DM Automation Sequences", "High-Ticket CRM Integrations", "Private Lead-Capture Funnels", "Weekly Performance Audits"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="8" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 13h20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="9" cy="18" r="1.5" fill="currentColor" />
        <circle cx="14" cy="18" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
];

const BONUS_ITEMS = [
  { label: "Niche & Positioning Deep Audit", icon: "◈" },
  { label: "90-Day Content Blueprint", icon: "◈" },
  { label: "Monetization Roadmap", icon: "◈" },
  { label: "Sovereign Hook Vault (50+ frameworks)", icon: "◈" },
];

export default function RoadmapBonus() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGPathElement>(null);
  const [activePhase, setActivePhase] = useState<number | null>(null);
  const [selectedModalPhase, setSelectedModalPhase] = useState<number | null>(null);
  const [accessHovered, setAccessHovered] = useState(false);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Draw SVG spine on scroll
      if (svgRef.current) {
        const len = svgRef.current.getTotalLength();
        gsap.set(svgRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(svgRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            scrub: 1.5,
          },
        });
      }

      // Header reveal
      gsap.fromTo(
        ".rb-header-el",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".rb-header",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Phase cards reveal
      gsap.fromTo(
        ".rb-phase-card",
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".rb-phases",
            start: "top 75%",
            once: true,
          },
        }
      );

      // Auto-open accordions on scroll
      const cards = sectionRef.current.querySelectorAll(".rb-phase-card");
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => setActivePhase(idx),
          onEnterBack: () => setActivePhase(idx),
          onLeaveBack: () => {
            if (idx === 0) {
              setActivePhase(null);
            }
          },
        });
      });

      // Bonus items reveal
      gsap.fromTo(
        ".rb-bonus-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".rb-bonus",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      id="roadmap"
      style={{
        backgroundColor: "rgb(255, 248, 240)",
        position: "relative",
        overflow: "hidden",
        padding: "120px 0 140px",
        borderTop: "1px solid rgba(192, 133, 82, 0.15)",
      }}
    >
      <style>{`
        @keyframes rb-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes rb-pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes shinePassRB {
          0%   { transform: translateX(-200%) skewX(-20deg); }
          100% { transform: translateX(300%) skewX(-20deg); }
        }
        .rb-phase-card { opacity: 0; }
        .rb-header-el { opacity: 0; }
        .rb-bonus-item { opacity: 0; }

        @media (max-width: 767.98px) {
          .rb-spine-container {
            left: 20px !important;
          }
          .rb-phase-card {
            grid-template-columns: 40px 1fr !important;
          }
          .rb-node {
            width: 40px !important;
            height: 40px !important;
          }
          .rb-node svg {
            width: 18px !important;
            height: 18px !important;
          }
          .rb-pulse-ring {
            width: 40px !important;
            height: 40px !important;
          }
          .rb-content-card {
            padding: 20px 16px !important;
            margin-left: 12px !important;
          }
          .rb-vip-pass {
            padding: 24px 20px !important;
          }
        }
      `}</style>

      {/* Decorative dots */}
      <div aria-hidden="true" style={{ position: "absolute", top: "10%", right: "8%", pointerEvents: "none", zIndex: 0 }}>
        <div style={{ width: "200px", height: "200px", borderRadius: "50%", border: "1px dashed rgba(192,133,82,0.18)", animation: "rb-orbit 30s linear infinite" }}>
          <div style={{ position: "absolute", top: "-3px", left: "50%", transform: "translateX(-50%)", width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "rgba(192,133,82,0.4)" }} />
        </div>
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "15%",
          left: "5%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(192,133,82,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px, 4vw, 60px)",
        }}
      >
        {/* ── HEADER ── */}
        <div className="rb-header" style={{ marginBottom: "88px" }}>
          <p className="rb-header-el" style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.35em", color: "rgb(192, 133, 82)", textTransform: "uppercase", margin: "0 0 20px" }}>
            // PROTOCOL APPOINTMENT
          </p>
          <h2
            className="rb-header-el"
            style={{
              fontFamily: "var(--font-tasa)",
              fontWeight: 900,
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.04em",
              color: "rgb(75, 46, 43)",
              margin: "0 0 24px",
            }}
          >
            THE BLUEPRINT
            <br />
            <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: 400, color: "rgb(192, 133, 82)" }}>
              session.
            </span>
          </h2>
          <p
            className="rb-header-el"
            style={{
              fontFamily: "var(--font-basic)",
              fontSize: "15px",
              color: "rgb(140, 90, 60)",
              lineHeight: 1.75,
              maxWidth: "520px",
              margin: 0,
            }}
          >
            Every engagement begins with an exclusive 1-on-1 private advisory with Salem&apos;s sovereign authority architect. A highly calculated audit.
          </p>
        </div>

        {/* ── THREE PHASE CARDS + SVG SPINE ── */}
        <div className="rb-phases" style={{ position: "relative" }}>
          {/* Vertical SVG spine */}
          <div
            className="rb-spine-container"
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "36px",
              top: 0,
              bottom: 0,
              width: "2px",
              zIndex: 0,
            }}
          >
            <svg
              width="2"
              height="100%"
              viewBox="0 0 2 600"
              preserveAspectRatio="none"
              style={{ display: "block", height: "100%" }}
            >
              <path
                ref={svgRef}
                d="M 1 0 Q 1 300 1 600"
                stroke="rgb(192, 133, 82)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Phase cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", paddingLeft: "0" }}>
            {PHASES.map((phase, idx) => (
              <div
                key={idx}
                className="rb-phase-card"
                onClick={() => setSelectedModalPhase(idx)}
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "72px 1fr",
                  gap: "0",
                  cursor: "pointer",
                }}
              >
                {/* Node */}
                <div className="rb-node-wrapper" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", zIndex: 1 }}>
                  <div
                    className="rb-node"
                    style={{
                      width: "72px",
                      height: "72px",
                      borderRadius: "50%",
                      border: `2px solid ${activePhase === idx ? "rgb(192,133,82)" : "rgba(192,133,82,0.3)"}`,
                      backgroundColor: activePhase === idx ? "rgb(192,133,82)" : "rgb(255, 248, 240)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: activePhase === idx ? "rgb(255,248,240)" : "rgb(192,133,82)",
                      transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                      boxShadow: activePhase === idx ? "0 8px 32px rgba(192,133,82,0.3)" : "none",
                      flexShrink: 0,
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    {phase.icon}
                  </div>
                  {/* Pulse ring */}
                  {activePhase === idx && (
                    <div
                      className="rb-pulse-ring"
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "72px",
                        height: "72px",
                        borderRadius: "50%",
                        border: "2px solid rgba(192,133,82,0.5)",
                        animation: "rb-pulse 1.5s ease-out infinite",
                        pointerEvents: "none",
                        zIndex: 1,
                      }}
                    />
                  )}
                </div>

                {/* Content card */}
                <div
                  className="rb-content-card"
                  style={{
                    backgroundColor: activePhase === idx ? "rgb(248, 240, 232)" : "rgba(255,248,240,0.6)",
                    border: `1px solid ${activePhase === idx ? "rgba(192,133,82,0.4)" : "rgba(192,133,82,0.15)"}`,
                    borderRadius: "20px",
                    padding: "28px 32px",
                    marginLeft: "16px",
                    transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Active background glow */}
                  {activePhase === idx && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "radial-gradient(circle at 20% 50%, rgba(192,133,82,0.07) 0%, transparent 60%)",
                        pointerEvents: "none",
                      }}
                    />
                  )}

                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", position: "relative", zIndex: 1 }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.28em", color: "rgb(192,133,82)", textTransform: "uppercase", margin: "0 0 10px" }}>
                        {phase.phaseLabel}
                      </p>
                      <h3
                        style={{
                          fontFamily: "var(--font-tasa)",
                          fontWeight: 800,
                          fontSize: "clamp(1.15rem, 2.2vw, 1.55rem)",
                          lineHeight: 1.25,
                          letterSpacing: "-0.02em",
                          color: "rgb(75, 46, 43)",
                          margin: 0,
                        }}
                      >
                        {phase.title}
                      </h3>
                    </div>
                    {/* Phase number */}
                    <span
                      style={{
                        fontFamily: "var(--font-tasa)",
                        fontWeight: 900,
                        fontSize: "3rem",
                        lineHeight: 1,
                        color: "rgba(192,133,82,0.12)",
                        letterSpacing: "-0.04em",
                        flexShrink: 0,
                        userSelect: "none",
                      }}
                    >
                      {phase.num}
                    </span>
                  </div>

                  {/* Expandable content */}
                  <AnimatePresence initial={false}>
                    {activePhase === idx && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: "hidden" }}
                        onAnimationComplete={() => {
                          ScrollTrigger.refresh();
                        }}
                      >
                        <div style={{ paddingTop: "20px", position: "relative", zIndex: 1 }}>
                          <p
                            style={{
                              fontFamily: "var(--font-basic)",
                              fontSize: "14px",
                              color: "rgb(140, 90, 60)",
                              lineHeight: 1.8,
                              margin: "0 0 20px",
                            }}
                          >
                            {phase.desc}
                          </p>
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              padding: "8px 16px",
                              borderRadius: "100px",
                              border: "1px solid rgba(192,133,82,0.35)",
                              backgroundColor: "rgba(192,133,82,0.07)",
                            }}
                          >
                            <span style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "rgb(192,133,82)", flexShrink: 0 }} />
                            <span style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.14em", color: "rgb(192,133,82)", textTransform: "uppercase" }}>
                              {phase.deliverable}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Chevron */}
                  <motion.div
                    animate={{ rotate: activePhase === idx ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: "absolute",
                      bottom: "20px",
                      right: "24px",
                      color: "rgba(192,133,82,0.5)",
                      fontSize: "16px",
                      lineHeight: 1,
                    }}
                  >
                    ↓
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BONUS SECTION ── */}
        <div className="rb-bonus" style={{ marginTop: "96px" }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "40px" }}>
            <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(192,133,82,0.2)" }} />
            <p style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.3em", color: "rgb(192,133,82)", textTransform: "uppercase", margin: 0, whiteSpace: "nowrap" }}>
              INCLUDED BONUSES
            </p>
            <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(192,133,82,0.2)" }} />
          </div>

          {/* Bonus grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              marginBottom: "64px",
            }}
          >
            {BONUS_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="rb-bonus-item"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "20px 24px",
                  borderRadius: "14px",
                  border: "1px solid rgba(192,133,82,0.18)",
                  backgroundColor: "rgba(255,248,240,0.8)",
                  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(192,133,82,0.45)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(192,133,82,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(192,133,82,0.18)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <span style={{ color: "rgb(192,133,82)", fontSize: "16px", lineHeight: 1, flexShrink: 0 }}>✦</span>
                <span style={{ fontFamily: "var(--font-basic)", fontSize: "13.5px", color: "rgb(75, 46, 43)", lineHeight: 1.45 }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* ── VIP ACCESS PASS ── */}
          <div
            onMouseEnter={() => setAccessHovered(true)}
            onMouseLeave={() => setAccessHovered(false)}
            className="rb-vip-pass"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "20px",
              border: "1.5px solid rgba(192, 133, 82, 0.35)",
              background: "linear-gradient(135deg, rgba(255,248,240,0.9) 0%, rgba(240,225,208,0.9) 100%)",
              padding: "36px 44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              flexWrap: "wrap",
              cursor: "default",
              boxShadow: accessHovered ? "0 20px 60px rgba(192,133,82,0.12)" : "0 4px 24px rgba(192,133,82,0.06)",
              transition: "box-shadow 0.4s ease",
            }}
          >
            {/* Shine scan */}
            {accessHovered && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
                  width: "60%",
                  height: "100%",
                  pointerEvents: "none",
                  animation: "shinePassRB 1.1s ease-out infinite",
                  zIndex: 1,
                }}
              />
            )}

            {/* Left side decorative bar */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: "4px",
                borderRadius: "20px 0 0 20px",
                backgroundColor: "rgb(192,133,82)",
              }}
            />

            <div style={{ paddingLeft: "12px", position: "relative", zIndex: 2 }}>
              <p style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.28em", color: "rgb(192,133,82)", textTransform: "uppercase", margin: "0 0 6px" }}>
                REIZ MEDIA — VIP ACCESS PASS — № 094 / 100
              </p>
              <p style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: "18px", color: "rgb(75, 46, 43)", margin: 0, lineHeight: 1.35 }}>
                Sovereign Personal Branding Audit
              </p>
            </div>

            <a
              href="https://wa.me/919128006318?text=Hi%20Reiz%20Media%2C%20I%27d%20like%20to%20book%20a%20Vision%20Session."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-tasa)",
                fontWeight: 800,
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "rgb(255, 248, 240)",
                textTransform: "uppercase",
                padding: "14px 28px",
                borderRadius: "100px",
                border: "none",
                background: "rgb(75, 46, 43)",
                textDecoration: "none",
                transition: "background 0.3s ease",
                position: "relative",
                zIndex: 2,
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgb(192, 133, 82)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgb(75, 46, 43)";
              }}
            >
              ADMIT ONE →
            </a>
          </div>
        </div>
      </div>

      {/* ── IMMERSIVE DETAIL MODAL POPUP ── */}
      <AnimatePresence>
        {selectedModalPhase !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Frosted Glass Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModalPhase(null)}
              className="absolute inset-0 bg-[rgba(75,46,43,0.55)] backdrop-blur-xl"
              style={{ cursor: "zoom-out" }}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 35 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="relative w-full max-w-2xl bg-[rgb(255,248,240)] rounded-[32px] border border-[rgba(192,133,82,0.32)] shadow-2xl p-8 md:p-12 overflow-hidden z-10"
              style={{
                boxShadow: "0 30px 80px rgba(140, 90, 60, 0.16)",
              }}
            >
              {/* Decorative Tech Ring */}
              <div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full border border-dashed border-[rgba(192,133,82,0.15)] animate-spin pointer-events-none"
                style={{ animationDuration: "25s" }}
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedModalPhase(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-[rgba(192,133,82,0.22)] bg-transparent hover:bg-[rgb(192,133,82)] hover:text-[rgb(255,248,240)] flex items-center justify-center transition-colors duration-300 z-20 group"
                aria-label="Close modal"
              >
                <span className="font-mono text-[12px] group-hover:rotate-90 transition-transform duration-300">✕</span>
              </button>

              {/* Modal Body */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Phase index / label */}
                <p
                  style={{
                    fontFamily: "monospace",
                    fontSize: "10px",
                    letterSpacing: "0.28em",
                    color: "rgb(192, 133, 82)",
                    textTransform: "uppercase",
                    margin: "0 0 12px",
                  }}
                >
                  {PHASES[selectedModalPhase].phaseLabel}
                </p>

                {/* Main Heading */}
                <h3
                  style={{
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 900,
                    fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                    color: "rgb(75, 46, 43)",
                    marginBottom: "24px",
                  }}
                >
                  {PHASES[selectedModalPhase].title}
                </h3>

                {/* Sub-line separator */}
                <div className="w-16 h-[2px] bg-[rgb(192,133,82)] mb-8 opacity-70" />

                {/* Extended Strategy description */}
                <p
                  style={{
                    fontFamily: "var(--font-basic)",
                    fontSize: "15px",
                    color: "rgb(140, 90, 60)",
                    lineHeight: 1.8,
                    marginBottom: "32px",
                  }}
                >
                  {PHASES[selectedModalPhase].desc}
                </p>

                {/* Bullet Points Section */}
                <h4
                  style={{
                    fontFamily: "monospace",
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    color: "rgba(140, 90, 60, 0.65)",
                    textTransform: "uppercase",
                    marginBottom: "16px",
                  }}
                >
                  // TARGET CORE DELIVERABLES
                </h4>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: "10px",
                    marginBottom: "36px",
                  }}
                >
                  {PHASES[selectedModalPhase].details.map((detail, di) => (
                    <div key={di} className="flex items-center gap-3">
                      <span className="text-[rgb(192,133,82)]">✦</span>
                      <span
                        style={{
                          fontFamily: "var(--font-basic)",
                          fontSize: "14px",
                          color: "rgb(75, 46, 43)",
                        }}
                      >
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Contract Deliverable badge */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 20px",
                    borderRadius: "16px",
                    border: "1.5px solid rgba(192, 133, 82, 0.35)",
                    backgroundColor: "rgba(192, 133, 82, 0.05)",
                    width: "fit-content",
                  }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[rgb(192,133,82)] animate-pulse" />
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: "10px",
                      letterSpacing: "0.15em",
                      color: "rgb(192, 133, 82)",
                      textTransform: "uppercase",
                    }}
                  >
                    DELIVERABLE: {PHASES[selectedModalPhase].deliverable}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
