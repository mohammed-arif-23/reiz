"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProgressiveBlur from "./ProgressiveBlur";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Step {
  num: string;
  stage: string;
  title: string;
  description: string;
  details: string[];
  metric: string;
  metricLabel: string;
}

const steps: Step[] = [
  {
    num: "01",
    stage: "ANALYZE",
    title: "Deep-Dive Research",
    description:
      "We dissect your niche, scrape viral patterns, and reverse-engineer what made your competitors blow up. Then we find the gap they all missed.",
    details: [
      "Competitor Gap Analysis",
      "Viral Marker Extraction",
      "Audience Pattern Locking",
    ],
    metric: "400M+",
    metricLabel: "Analyzed Views",
  },
  {
    num: "02",
    stage: "SCRIPT",
    title: "Psycho-Viral Scripting",
    description:
      "25–30 scripts engineered to steal attention in 0.5 seconds. Every hook is a psychological trap. Every line earns the next.",
    details: [
      "Micro-Hook Calibration",
      "Information Gap Pacing",
      "High-Conversion Call-to-Actions",
    ],
    metric: "94.2%",
    metricLabel: "Average Hook Retention",
  },
  {
    num: "03",
    stage: "SHOOT",
    title: "Guided Production Shoot",
    description:
      "Two days a month. Our directors run you line by line — posture, pacing, energy. You show up. We make you look inevitable.",
    details: [
      "Facial Pacing Calibration",
      "Studio Audio Synchronization",
      "High-Status Delivery Coaching",
    ],
    metric: "2 Days",
    metricLabel: "Monthly Studio Commitment",
  },
  {
    num: "04",
    stage: "EDIT",
    title: "High-Retention Editing",
    description:
      "Cinematic cuts, motion graphics, surgical sound design. We build the kind of videos people watch twice without knowing why.",
    details: [
      "A-Roll / B-Roll Staggering",
      "Sub-Bass Accent Injections",
      "Frame-Level Audio Triggers",
    ],
    metric: "2.1x",
    metricLabel: "Avg. Watchtime Multiplier",
  },
  {
    num: "05",
    stage: "DISTRIBUTE",
    title: "Algorithmic Distribution",
    description:
      "Custom thumbnails, SEO copy, surgical timing. We don't post and pray. We post and dominate.",
    details: [
      "Thumbnail Visual Isolation",
      "Peak-Hour Window Mapping",
      "Multi-Platform SEO Metadata",
    ],
    metric: "10x",
    metricLabel: "Reach Acceleration Rate",
  },
  {
    num: "06",
    stage: "AUTOMATE",
    title: "Lead Nurturing Engine",
    description:
      "Automated DM flows turn your viral views into warm business leads while you sleep. The audience works for you, not the other way around.",
    details: [
      "DM Trigger Architecture",
      "CRM Capture Integration",
      "Lead-Nurturing Sequencer",
    ],
    metric: "+280%",
    metricLabel: "Lead Capture Lift",
  },
];

/* ── SVG path for the winding vertical line ── */
function buildSnakePath(count: number, width: number, stepH: number) {
  const cx = width / 2;
  const amp = 140;
  let d = `M ${cx} 0`;
  for (let i = 0; i < count; i++) {
    const y1 = i * stepH;
    const y2 = (i + 1) * stepH;
    const midY = (y1 + y2) / 2;
    const dir = i % 2 === 0 ? 1 : -1;
    d += ` C ${cx} ${y1 + stepH * 0.15}, ${cx + amp * dir} ${midY - stepH * 0.15}, ${cx + amp * dir} ${midY}`;
    d += ` C ${cx + amp * dir} ${midY + stepH * 0.15}, ${cx} ${y2 - stepH * 0.15}, ${cx} ${y2}`;
  }
  return d;
}

const STEP_HEIGHT = 520;
const SVG_WIDTH = 800;
const totalH = steps.length * STEP_HEIGHT;
const snakePath = buildSnakePath(steps.length, SVG_WIDTH, STEP_HEIGHT);

/* ── Floating dot component ── */
function FloatingDot({ delay, x, size, top }: { delay: number; x: string; size: number; top: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top,
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "rgba(192, 133, 82, 0.12)",
        animation: `gp-float ${6 + delay * 2}s ease-in-out ${delay}s infinite alternate`,
        pointerEvents: "none",
      }}
    />
  );
}

export default function GrowthProtocol() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const svgPathMobileRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(-1);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      if (!sectionRef.current) return;

      // Draw the SVG desktop path on scroll
      if (svgPathRef.current) {
        const path = svgPathRef.current;
        const pathLength = path.getTotalLength();
        gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 0.8,
          },
        });
      }

      // Draw the SVG mobile path on scroll
      if (svgPathMobileRef.current) {
        const path = svgPathMobileRef.current;
        const pathLength = path.getTotalLength();
        gsap.set(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 0.8,
          },
        });
      }

      // Progress bar
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 0.5,
          },
        });
      }

      // Animate step cards
      steps.forEach((_, i) => {
        const card = document.querySelector(`[data-step-card="${i}"]`);
        if (!card) return;

        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
              onEnter: () => setActiveStep(i),
              onEnterBack: () => setActiveStep(i),
            },
          }
        );
      });

      return () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <>
      <style>{`
        @keyframes gp-float {
          0% { transform: translateY(0px) rotate(0deg); opacity: 0.4; }
          100% { transform: translateY(-30px) rotate(180deg); opacity: 0.15; }
        }
        @keyframes gp-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes gp-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        /* Default: hide mobile SVG, show desktop */
        .gp-svg-mobile {
          display: none !important;
        }
        .gp-svg-desktop {
          display: block !important;
        }

        @media (max-width: 1023.98px) {
          .gp-svg-mobile {
            display: block !important;
          }
          .gp-svg-desktop {
            display: none !important;
          }
          .gp-card-row {
            justify-content: flex-start !important;
            padding-left: 64px !important;
            padding-right: 12px !important;
          }
          .gp-card-inner {
            max-width: 100% !important;
            padding: 24px 20px !important;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        id="protocol"
        style={{
          position: "relative",
          backgroundColor: "rgb(255, 248, 240)",
          overflow: "hidden",
          paddingBottom: "80px",
        }}
      >
        <ProgressiveBlur position="top" backgroundColor="rgb(255, 248, 240)" height="140px" zIndex={10} />
        {/* Floating decorative dots */}
        <FloatingDot delay={0} x="8%" size={8} top="35%" />
        <FloatingDot delay={1.5} x="85%" size={6} top="55%" />
        <FloatingDot delay={0.8} x="92%" size={10} top="28%" />
        <FloatingDot delay={2} x="5%" size={5} top="68%" />
        <FloatingDot delay={3} x="15%" size={7} top="45%" />

        {/* Rotating accent ring */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "200px",
            right: "-60px",
            width: "120px",
            height: "120px",
            border: "1px solid rgba(192, 133, 82, 0.08)",
            borderRadius: "50%",
            animation: "gp-rotate 30s linear infinite",
            pointerEvents: "none",
          }}
        />

        {/* ── Section Header ── */}
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "120px 24px 80px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "monospace",
              fontSize: "10px",
              letterSpacing: "0.35em",
              color: "rgb(192, 133, 82)",
              textTransform: "uppercase",
              marginBottom: "24px",
            }}
          >
            // OUR PROCESS
          </p>
          <h2
            style={{
              fontFamily: "var(--font-tasa)",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "rgb(75, 46, 43)",
              margin: "0 0 24px",
            }}
          >
            THE SYSTEM BEHIND
            <br />
            THE{" "}
            <span
              style={{
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: "rgb(192, 133, 82)",
              }}
            >
              results.
            </span>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-basic)",
              fontSize: "15px",
              lineHeight: 1.7,
              color: "rgb(140, 90, 60)",
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            Six precision-engineered stages. Each one designed to compound
            into unstoppable momentum.
          </p>
        </div>

        {/* ── Timeline SVG + Cards Container ── */}
        <div
          style={{
            position: "relative",
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          {/* SVG snake path (Desktop Winding Timeline) */}
          <svg
            className="gp-svg-container gp-svg-desktop"
            viewBox={`0 0 ${SVG_WIDTH} ${totalH}`}
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "100%",
              maxWidth: "800px",
              height: `${totalH}px`,
              pointerEvents: "none",
              zIndex: 0,
            }}
            fill="none"
          >
            {/* Background ghost path */}
            <path
              d={snakePath}
              stroke="rgba(192, 133, 82, 0.08)"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            {/* Animated draw path */}
            <path
              ref={svgPathRef}
              d={snakePath}
              stroke="rgb(192, 133, 82)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Node circles at each step */}
            {steps.map((_, i) => {
              const y = i * STEP_HEIGHT + STEP_HEIGHT / 2;
              const cx = SVG_WIDTH / 2;
              const isActive = activeStep >= i;
              return (
                <g key={i}>
                  {/* Pulse ring */}
                  {activeStep === i && (
                    <circle
                      className="gp-circle-pulse"
                      cx={cx}
                      cy={y}
                      r={16}
                      fill="none"
                      stroke="rgb(192, 133, 82)"
                      strokeWidth="1"
                      opacity={0.4}
                      style={{ animation: "gp-pulse 2s ease-in-out infinite" }}
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                  {/* Outer ring */}
                  <circle
                    className="gp-circle-outer"
                    cx={cx}
                    cy={y}
                    r={12}
                    fill={isActive ? "rgba(192, 133, 82, 0.1)" : "rgba(192, 133, 82, 0.03)"}
                    stroke={isActive ? "rgb(192, 133, 82)" : "rgba(192, 133, 82, 0.15)"}
                    strokeWidth="1.5"
                    style={{ transition: "all 0.5s ease" }}
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Inner dot */}
                  <circle
                    className="gp-circle-inner"
                    cx={cx}
                    cy={y}
                    r={isActive ? 5 : 3}
                    fill={isActive ? "rgb(192, 133, 82)" : "rgba(140, 90, 60, 0.3)"}
                    style={{ transition: "all 0.5s ease" }}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </svg>

          {/* Mobile Straight Timeline (Sticky on Left Column) */}
          <svg
            className="gp-svg-mobile"
            viewBox={`0 0 40 ${totalH}`}
            style={{
              position: "absolute",
              top: 0,
              left: "20px",
              width: "40px",
              height: `${totalH}px`,
              pointerEvents: "none",
              zIndex: 0,
            }}
            fill="none"
          >
            {/* Background line */}
            <line
              x1="20"
              y1="0"
              x2="20"
              y2={totalH}
              stroke="rgba(192, 133, 82, 0.08)"
              strokeWidth="2"
            />
            {/* Animated draw path */}
            <path
              ref={svgPathMobileRef}
              d={`M 20 0 L 20 ${totalH}`}
              stroke="rgb(192, 133, 82)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />

            {/* Node circles mapped dynamically */}
            {steps.map((_, i) => {
              const y = i * STEP_HEIGHT + STEP_HEIGHT / 2;
              const cx = 20;
              const isActive = activeStep >= i;
              return (
                <g key={i}>
                  {/* Pulse ring */}
                  {activeStep === i && (
                    <circle
                      cx={cx}
                      cy={y}
                      r={16}
                      fill="none"
                      stroke="rgb(192, 133, 82)"
                      strokeWidth="1"
                      opacity={0.4}
                      style={{ animation: "gp-pulse 2s ease-in-out infinite" }}
                    />
                  )}
                  {/* Outer ring */}
                  <circle
                    cx={cx}
                    cy={y}
                    r={10}
                    fill={isActive ? "rgba(192, 133, 82, 0.1)" : "rgba(192, 133, 82, 0.03)"}
                    stroke={isActive ? "rgb(192, 133, 82)" : "rgba(192, 133, 82, 0.15)"}
                    strokeWidth="1.5"
                    style={{ transition: "all 0.5s ease" }}
                  />
                  {/* Inner dot */}
                  <circle
                    cx={cx}
                    cy={y}
                    r={isActive ? 4 : 2}
                    fill={isActive ? "rgb(192, 133, 82)" : "rgba(140, 90, 60, 0.3)"}
                    style={{ transition: "all 0.5s ease" }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Step cards */}
          <div style={{ position: "relative", zIndex: 1 }}>
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={step.num}
                  data-step-card={i}
                  className="gp-card-row"
                  style={{
                    display: "flex",
                    justifyContent: isLeft ? "flex-start" : "flex-end",
                    paddingTop: i === 0 ? "40px" : "0",
                    height: `${STEP_HEIGHT}px`,
                    alignItems: "center",
                    opacity: 0,
                  }}
                >
                  <div
                    className="gp-card-inner"
                    style={{
                      maxWidth: "420px",
                      width: "100%",
                      padding: "36px 32px",
                      backgroundColor: "rgba(255, 255, 255, 0.7)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      borderRadius: "20px",
                      border: activeStep === i
                        ? "1.5px solid rgba(192, 133, 82, 0.35)"
                        : "1px solid rgba(140, 90, 60, 0.1)",
                      boxShadow: activeStep === i
                        ? "0 20px 60px rgba(192, 133, 82, 0.08), 0 4px 16px rgba(75, 46, 43, 0.04)"
                        : "0 8px 32px rgba(75, 46, 43, 0.03)",
                      transition: "border-color 0.5s ease, box-shadow 0.5s ease",
                    }}
                  >
                    {/* Stage badge */}
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "monospace",
                          fontSize: "9px",
                          letterSpacing: "0.25em",
                          color: "rgb(192, 133, 82)",
                          textTransform: "uppercase",
                        }}
                      >
                        STAGE {step.num} — {step.stage}
                      </span>
                    </div>

                    {/* Ghost number */}
                    <div style={{ position: "relative" }}>
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          top: "-20px",
                          right: "-8px",
                          fontFamily: "var(--font-tasa)",
                          fontWeight: 900,
                          fontSize: "7rem",
                          lineHeight: 1,
                          color: "rgb(75, 46, 43)",
                          opacity: 0.03,
                          userSelect: "none",
                          pointerEvents: "none",
                        }}
                      >
                        {step.num}
                      </span>

                      {/* Title */}
                      <h3
                        style={{
                          fontFamily: "var(--font-tasa)",
                          fontWeight: 900,
                          fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)",
                          color: "rgb(75, 46, 43)",
                          lineHeight: 1.1,
                          letterSpacing: "-0.02em",
                          margin: "0 0 12px",
                          textTransform: "uppercase",
                        }}
                      >
                        {step.title}
                      </h3>
                    </div>

                    {/* Separator */}
                    <div
                      style={{
                        width: "32px",
                        height: "1.5px",
                        backgroundColor: "rgb(192, 133, 82)",
                        marginBottom: "14px",
                        opacity: 0.6,
                      }}
                    />

                    {/* Description */}
                    <p
                      style={{
                        fontFamily: "var(--font-basic)",
                        fontSize: "14px",
                        lineHeight: 1.7,
                        color: "rgb(140, 90, 60)",
                        marginBottom: "20px",
                      }}
                    >
                      {step.description}
                    </p>

                    {/* Details pills */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "6px",
                        marginBottom: "24px",
                      }}
                    >
                      {step.details.map((detail, di) => (
                        <span
                          key={di}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "5px 12px",
                            borderRadius: "100px",
                            border: "1px solid rgba(192, 133, 82, 0.2)",
                            backgroundColor: "rgba(192, 133, 82, 0.04)",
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

                    {/* Metric */}
                    <div
                      style={{
                        borderTop: "1px solid rgba(140, 90, 60, 0.1)",
                        paddingTop: "16px",
                        display: "flex",
                        alignItems: "baseline",
                        gap: "12px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-tasa)",
                          fontWeight: 900,
                          fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                          color: "rgb(192, 133, 82)",
                          lineHeight: 1,
                          letterSpacing: "-0.03em",
                        }}
                      >
                        {step.metric}
                      </span>
                      <span
                        style={{
                          fontFamily: "monospace",
                          fontSize: "9px",
                          letterSpacing: "0.15em",
                          color: "rgba(140, 90, 60, 0.6)",
                          textTransform: "uppercase",
                        }}
                      >
                        {step.metricLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Progress bar at bottom ── */}
        <div
          style={{
            maxWidth: "900px",
            margin: "60px auto 0",
            padding: "0 24px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            {steps.map((step) => (
              <span
                key={step.num}
                style={{
                  fontFamily: "monospace",
                  fontSize: "9px",
                  letterSpacing: "0.12em",
                  color: "rgba(192, 133, 82, 0.5)",
                  textTransform: "uppercase",
                }}
              >
                {step.stage}
              </span>
            ))}
          </div>
          <div
            style={{
              width: "100%",
              height: "2px",
              backgroundColor: "rgba(192, 133, 82, 0.1)",
              borderRadius: "1px",
              overflow: "hidden",
            }}
          >
            <div
              ref={progressRef}
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "rgb(192, 133, 82)",
                transform: "scaleX(0)",
                transformOrigin: "left center",
              }}
            />
          </div>
        </div>
        <ProgressiveBlur position="bottom" backgroundColor="rgb(255, 248, 240)" height="160px" zIndex={10} />
      </section>
    </>
  );
}
