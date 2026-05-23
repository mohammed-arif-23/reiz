"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const teamRoles = [
  {
    initial: "E",
    role: "SR. EDITOR",
    description: "High-retention visuals, Hormozi-style captions, sound design. Built to stop the scroll cold.",
  },
  {
    initial: "S",
    role: "STRATEGIST",
    description: "Scraping viral templates, auditing algorithm shifts daily. Your distribution pool, maximized.",
  },
  {
    initial: "C",
    role: "COPYWRITER",
    description: "25–30 psychologically hooked scripts a month. Cold reach becomes loyal audience.",
  },
];

export default function MeetTheMinds() {
  const sectionRef = useRef<HTMLElement>(null);
  const riyaImgRef = useRef<HTMLImageElement>(null);
  const vibhavImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      [riyaImgRef.current, vibhavImgRef.current].forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { scale: 1.08 },
          {
            scale: 1.0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "top 30%",
              scrub: 1.2,
            },
          }
        );
      });

      // Fade-in for text blocks
      gsap.fromTo(
        ".minds-text-block",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".team-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".team-cards-row",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="leadership"
      ref={sectionRef}
      style={{
        backgroundColor: "rgb(255, 248, 240)",
        position: "relative",
        overflow: "hidden",
        padding: "96px 0 80px",
      }}
    >
      {/* Grain overlay */}
      <svg
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.08,
        }}
      >
        <filter id="minds-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.70"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#minds-grain)" />
      </svg>

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "20%",
          left: "-80px",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          backgroundColor: "rgb(192, 133, 82)",
          opacity: 0.07,
          filter: "blur(100px)",
          willChange: "opacity",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Section label */}
        <p
          style={{
            fontFamily: "var(--font-basic)",
            fontSize: "11px",
            letterSpacing: "0.2em",
            color: "rgb(140, 90, 60)",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          Leadership
        </p>
        <h2
          className="minds-text-block"
          style={{
            fontFamily: "var(--font-tasa)",
            fontWeight: 900,
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            lineHeight: 1,
            color: "rgb(75, 46, 43)",
            letterSpacing: "-0.03em",
            marginBottom: "56px",
          }}
        >
          THE MINDS<br />BEHIND IT ALL.
        </h2>

        {/* Asymmetric founders layout */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "16px",
            alignItems: "stretch",
          }}
          className="founders-grid"
        >
          {/* Riya — 60% wide */}
          <div
            style={{
              flex: "0 0 60%",
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
              minHeight: "560px",
            }}
          >
            <img
              ref={riyaImgRef}
              src="https://picsum.photos/seed/riya-founder/600/700"
              alt="Riya Upreti"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                willChange: "transform",
                transformOrigin: "center center",
              }}
            />

            {/* Dark overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(75, 46, 43, 0.88) 0%, rgba(75, 46, 43, 0.2) 50%, transparent 100%)",
              }}
            />

            {/* Text overlay */}
            <div
              className="founder-card-info"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "36px",
              }}
            >
              {/* Stat pills */}
              <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
                {["2.5M FOLLOWERS", "100M+ VIEWS"].map((stat) => (
                  <span
                    key={stat}
                    style={{
                      backgroundColor: "rgb(192, 133, 82)",
                      color: "rgb(75, 46, 43)",
                      fontFamily: "var(--font-tasa)",
                      fontWeight: 800,
                      fontSize: "0.65rem",
                      letterSpacing: "0.12em",
                      padding: "5px 12px",
                      borderRadius: "100px",
                    }}
                  >
                    {stat}
                  </span>
                ))}
              </div>

              <span
                style={{
                  fontFamily: "var(--font-basic)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.2em",
                  color: "rgb(192, 133, 82)",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: "8px",
                }}
              >
                Founder
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-tasa)",
                  fontWeight: 900,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  lineHeight: 1,
                  color: "rgb(255, 248, 240)",
                  marginBottom: "12px",
                  letterSpacing: "-0.02em",
                }}
              >
                RIYA UPRETI
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-basic)",
                  fontSize: "0.9rem",
                  color: "rgba(255, 248, 240, 0.75)",
                  lineHeight: 1.6,
                }}
              >
                She understands attention better than algorithms do.
              </p>
            </div>
          </div>

          {/* Vibhav — 40% wide, stacked */}
          <div
            style={{
              flex: "0 0 calc(40% - 16px)",
              display: "flex",
              flexDirection: "column",
              gap: "0",
              borderRadius: "20px",
              overflow: "hidden",
              backgroundColor: "rgba(140, 90, 60, 0.25)",
            }}
          >
            {/* Image top half */}
            <div
              style={{
                flex: "0 0 55%",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <img
                ref={vibhavImgRef}
                src="https://picsum.photos/seed/vibhav-ceo/600/700"
                alt="Vibhav Raj"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  willChange: "transform",
                  transformOrigin: "center center",
                }}
              />
            </div>

            {/* Text bottom half */}
            <div
              className="founder-card-info"
              style={{
                flex: "1",
                padding: "32px",
                backgroundColor: "rgba(140, 90, 60, 0.25)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-basic)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.18em",
                    color: "rgb(140, 90, 60)",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "10px",
                  }}
                >
                  Co-Founder & Strategist
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 900,
                    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                    lineHeight: 1,
                    color: "rgb(75, 46, 43)",
                    marginBottom: "14px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  VIBHAV RAJ
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-basic)",
                    fontSize: "0.875rem",
                    color: "rgb(75, 46, 43)",
                    lineHeight: 1.65,
                    opacity: 0.75,
                    marginBottom: "24px",
                  }}
                >
                  Ex-engineer. Now engineers virality instead.
                </p>
              </div>

              {/* Social links */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    color: "rgb(75, 46, 43)",
                    textDecoration: "none",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                  INSTAGRAM →
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    color: "rgb(75, 46, 43)",
                    textDecoration: "none",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect width="4" height="12" x="2" y="9"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                  LINKEDIN →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile stacking */}
        <style>{`
          @media (max-width: 768px) {
            .founders-grid {
              flex-direction: column !important;
            }
            .founders-grid > div {
              flex: none !important;
              width: 100% !important;
              min-height: 420px !important;
            }
            .founder-card-info {
              padding: 24px 20px !important;
            }
          }
        `}</style>

        {/* Supporting team */}
        <div
          className="team-cards-row"
          style={{
            marginTop: "40px",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {teamRoles.map((member) => (
            <div
              key={member.role}
              className="team-card"
              style={{
                backgroundColor: "rgb(75, 46, 43)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                willChange: "transform, opacity",
                opacity: 0,
              }}
            >
              {/* Monogram */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(140, 90, 60, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-tasa)",
                    fontWeight: 900,
                    fontSize: "1.1rem",
                    color: "rgb(75, 46, 43)",
                  }}
                >
                  {member.initial}
                </span>
              </div>

              <span
                style={{
                  fontFamily: "var(--font-tasa)",
                  fontWeight: 800,
                  fontSize: "0.8rem",
                  letterSpacing: "0.12em",
                  color: "rgb(255, 248, 240)",
                  textTransform: "uppercase",
                }}
              >
                {member.role}
              </span>

              <p
                style={{
                  fontFamily: "var(--font-basic)",
                  fontSize: "0.8rem",
                  color: "rgb(140, 90, 60)",
                  lineHeight: 1.65,
                }}
              >
                {member.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile team grid */}
        <style>{`
          @media (max-width: 640px) {
            .team-cards-row {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
