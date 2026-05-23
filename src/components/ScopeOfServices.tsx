"use client";

import { useRef } from "react";
import { Film, Aperture, Layout, Scissors, Share2 } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap as gsapRaw } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsapRaw.registerPlugin(ScrollTrigger);
}

const SERVICES = [
  {
    num: "01",
    title: "VIDEOGRAPHY",
    desc: "Cinematic 4K raw footage capturing. Guided line-by-line pacing and studio prompt direction.",
    icon: Film,
    details: ["4K Cine Capture", "Pacing & Direction", "Salem Studio Shoots", "Dynamic Lighting Setup"],
    gridClass: "lg:col-span-2 md:col-span-2 col-span-1",
  },
  {
    num: "02",
    title: "PHOTOGRAPHY",
    desc: "High-status portraits, glass refractions, and environmental branding shoots.",
    icon: Aperture,
    details: ["High-Status Portraits", "Glass Refractions", "Environmental Shoots", "Authority Branding"],
    gridClass: "lg:col-span-1 md:col-span-1 col-span-1",
  },
  {
    num: "03",
    title: "POSTER DESIGN",
    desc: "Sovereign visual graphics, high-conversion thumbnails, and striking typography posters.",
    icon: Layout,
    details: ["Sovereign Visuals", "High-Conversion Thumbnails", "Typography Design", "Brand Posters"],
    gridClass: "lg:col-span-1 md:col-span-1 col-span-1",
  },
  {
    num: "04",
    title: "HIGH-RETENTION EDITING",
    desc: "Frame-level pacing, cinematic sound design, customized LUT grading, and micro-animations.",
    icon: Scissors,
    details: ["Pacing Optimization", "Sound Design", "Custom LUT Grading", "Micro-Animations"],
    gridClass: "lg:col-span-1 md:col-span-1 col-span-1",
  },
  {
    num: "05",
    title: "PAGE MANAGEMENT",
    desc: "Algorithmic timing, metadata SEO publishing, lead-gen DM flow automation, and metrics auditing.",
    icon: Share2,
    details: ["Algorithmic Timing", "SEO Publishing", "DM Flow Automation", "Weekly Metrics Auditing"],
    gridClass: "lg:col-span-1 md:col-span-2 col-span-1",
  },
];

export default function ScopeOfServices() {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (!gridRef.current) return;

      // Staggered spring slide-up and scale-in for Bento cards on scroll entry
      gsapRaw.fromTo(
        ".bento-card-el",
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="capabilities"
      className="relative w-full py-28 px-6 md:px-12 overflow-hidden"
      style={{
        backgroundColor: "rgb(255, 248, 240)",
      }}
    >
      <style>{`
        .bento-card-premium {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.4s ease,
                      background-color 0.4s ease,
                      box-shadow 0.4s ease;
        }
        .bento-card-premium:hover {
          transform: translateY(-6px) scale(1.01) !important;
          border-color: rgba(192, 133, 82, 0.45) !important;
          background-color: rgba(255, 255, 255, 0.95) !important;
          box-shadow: 0 30px 60px rgba(140, 90, 60, 0.1) !important;
        }
        .bento-card-icon-box {
          transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .bento-card-premium:hover .bento-card-icon-box {
          transform: scale(1.12) rotate(6deg);
          background-color: rgb(192, 133, 82) !important;
          color: rgb(255, 248, 240) !important;
          box-shadow: 0 6px 20px rgba(192, 133, 82, 0.22) !important;
        }
      `}</style>

      {/* Technical Blueprint Grid Backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-[0]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(192,133,82,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(192,133,82,0.05)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem]" />
        
        {/* Concentric blueprint vector circles */}
        <svg className="absolute w-full h-full text-[rgba(192,133,82,0.035)]" xmlns="http://www.w3.org/2000/svg">
          <circle cx="15%" cy="25%" r="180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="85%" cy="75%" r="280" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 10" />
        </svg>
      </div>

      {/* Grain Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04] z-[2]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="grain-scope">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-scope)" />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* ── Section Header ── */}
        <div className="flex flex-col items-center text-center mb-20">
          <p
            style={{
              fontFamily: "monospace",
              fontSize: "10px",
              letterSpacing: "0.32em",
              color: "rgb(192, 133, 82)",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            // SERVICE CAPABILITIES
          </p>
          <h2
            style={{
              fontFamily: "var(--font-tasa)",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "rgb(75, 46, 43)",
              margin: "0 0 20px",
            }}
          >
            THE{" "}
            <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: 400, color: "rgb(192, 133, 82)" }}>
              SCOPE.
            </span>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-basic)",
              fontSize: "15px",
              color: "rgb(140, 90, 60)",
              lineHeight: 1.7,
              maxWidth: "520px",
              margin: 0,
            }}
          >
            End-to-end tactical execution. From raw cinematic capture to automated lead generation, we engineer every asset to command attention and lock in authority.
          </p>
        </div>

        {/* ── Bento Grid Layer ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div
                key={idx}
                className={`bento-card-el bento-card-premium rounded-[28px] p-8 md:p-10 flex flex-col justify-between ${svc.gridClass}`}
                style={{
                  border: "1px solid rgba(140, 90, 60, 0.16)",
                  backgroundColor: "rgba(255, 255, 255, 0.55)",
                  position: "relative",
                  overflow: "hidden",
                  minHeight: "340px",
                }}
              >
                {/* Visual Glass Sweep reflection overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(255,255,255,0.02)] to-[rgba(192,133,82,0.035)] pointer-events-none" />

                {/* Ghost index background number */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-15px",
                    right: "-10px",
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 900,
                    fontSize: "8.5rem",
                    lineHeight: 1,
                    color: "rgb(75, 46, 43)",
                    opacity: 0.025,
                    userSelect: "none",
                    pointerEvents: "none",
                  }}
                >
                  {svc.num}
                </span>

                {/* Card Head */}
                <div>
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <div
                      className="bento-card-icon-box flex items-center justify-center shrink-0 w-14 h-14 rounded-2xl"
                      style={{
                        border: "1px solid rgba(192, 133, 82, 0.3)",
                        backgroundColor: "rgba(192, 133, 82, 0.05)",
                        color: "rgb(192, 133, 82)",
                      }}
                    >
                      <Icon strokeWidth={1.5} className="w-6 h-6" />
                    </div>
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontSize: "12px",
                        fontWeight: "bold",
                        letterSpacing: "0.25em",
                        color: "rgba(192, 133, 82, 0.7)",
                      }}
                    >
                      / {svc.num}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3
                    style={{
                      fontFamily: "var(--font-tasa)",
                      fontWeight: 900,
                      fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)",
                      letterSpacing: "-0.02em",
                      color: "rgb(75, 46, 43)",
                      marginBottom: "14px",
                      lineHeight: 1.1,
                      position: "relative",
                      zIndex: 10,
                    }}
                  >
                    {svc.title}
                  </h3>

                  {/* Card Desc */}
                  <p
                    style={{
                      fontFamily: "var(--font-basic)",
                      fontSize: "14.5px",
                      color: "rgb(140, 90, 60)",
                      lineHeight: 1.65,
                      marginBottom: "24px",
                      position: "relative",
                      zIndex: 10,
                      maxWidth: "92%",
                    }}
                  >
                    {svc.desc}
                  </p>
                </div>

                {/* Detail Pills at bottom */}
                <div className="relative z-10 mt-6">
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    {svc.details.map((detail, di) => (
                      <span
                        key={di}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "6px 12px",
                          borderRadius: "100px",
                          border: "1px solid rgba(192, 133, 82, 0.16)",
                          backgroundColor: "rgba(255, 255, 255, 0.75)",
                          fontFamily: "monospace",
                          fontSize: "9px",
                          letterSpacing: "0.08em",
                          color: "rgb(140, 90, 60)",
                          textTransform: "uppercase",
                        }}
                      >
                        <span
                          style={{
                            width: "4px",
                            height: "4px",
                            borderRadius: "50%",
                            backgroundColor: "rgb(192, 133, 82)",
                            flexShrink: 0,
                          }}
                        />
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
