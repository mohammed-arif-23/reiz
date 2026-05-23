"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const faqs = [
  {
    question: "I don't have time to shoot content every week. How will this work?",
    answer:
      "You don't have to. We shoot every reel for the month in two dedicated studio days at our Salem setup. Planning, scripting, scene-setup, live prompt-direction — all handled. You show up, we capture. You leave.",
  },
  {
    question: "I'm not good on camera. Will I still pull this off?",
    answer:
      "Most of our clients had zero on-camera experience before day one. Our prompt director stands right in front of you during the shoot, guiding line-by-line. You don't need to memorize or perform — just speak.",
  },
  {
    question: "I don't know what to talk about. What kind of content will work for me?",
    answer:
      "That's our job. We research your niche, dissect competitors, uncover what the algorithm is starving for, and write 25–30 custom scripts a month aligned directly to your monetization goals.",
  },
  {
    question: "Will this get me real followers — or just good-looking videos?",
    answer:
      "Growth, authority, leads. Every hook, script, and CTA is engineered for maximum reach and warm-lead conversion. The Domination Protocol includes a contractual 100% refund guarantee if we don't reach 100K followers in 6 months.",
  },
  {
    question: "What if I don't have a niche yet?",
    answer:
      "During onboarding, we diagnose your strengths, isolate your positioning, and identify the highest-yielding sub-niche for you. You don't need to arrive with answers — just ambition.",
  },
  {
    question: "I already post but don't see results. Why would this be different?",
    answer:
      "Most creators post without structure. We use retention pacing, psychologically backed hooks, and data-proven trend scripting — the same system that's taken creators from zero to 100K+ and 7-figure revenues.",
  },
  {
    question: "How involved do I need to be in the process?",
    answer:
      "Two studio shoot days a month. That's it. Our team handles strategy, scripting, cinematography, sound design, SEO optimization, posting, and DM conversion flows.",
  },
  {
    question: "What if I don't like the final edits?",
    answer:
      "We share previews, take your feedback, and iterate until you're satisfied. Our editors ensure everything fits your brand aesthetic and comfort level before it goes anywhere near the internet.",
  },
  {
    question: "Is this only for influencers, or for business owners too?",
    answer:
      "Both. Whether you're building personal authority as a founder or generating warm organic leads for your services, we tailor the backend strategies to your exact goals.",
  },
  {
    question: "What's the investment?",
    answer:
      "The Domination Protocol retainer is ₹4,00,000 per month. That covers the entire ecosystem — research, scripting, pro shooting, cinematic editing, strategic publishing, and community lead automation. The Vision Session is a one-time ₹45,000.",
  },
  {
    question: "What exactly is the guarantee?",
    answer:
      "We're the only agency that backs it in a contract. If we don't scale you to 100K followers within 6 months, we work for 2 additional months completely free. If targets are still missed — every rupee back. No fine print. No excuses.",
  },
];

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className="faq-item"
      style={{
        borderBottom: "1px solid rgba(192, 133, 82, 0.15)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Active left accent line */}
      <motion.div
        animate={{ scaleY: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "3px",
          backgroundColor: "rgb(192, 133, 82)",
          transformOrigin: "top",
        }}
      />

      {/* Ghost number */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "60px",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "var(--font-tasa)",
          fontWeight: 900,
          fontSize: "clamp(4rem, 7vw, 7rem)",
          lineHeight: 1,
          color: "rgb(75, 46, 43)",
          opacity: isOpen ? 0.06 : 0.025,
          userSelect: "none",
          pointerEvents: "none",
          transition: "opacity 0.4s ease",
          letterSpacing: "-0.04em",
        }}
      >
        {num}
      </span>

      <button
        onClick={onToggle}
        className="faq-btn"
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: "20px",
          padding: "28px 28px 28px 20px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          position: "relative",
          zIndex: 1,
        }}
        aria-expanded={isOpen}
      >
        {/* Number badge */}
        <span
          style={{
            fontFamily: "var(--font-tasa)",
            fontWeight: 900,
            fontSize: "0.8rem",
            letterSpacing: "0.08em",
            color: "rgb(192, 133, 82)",
            lineHeight: 1,
            flexShrink: 0,
            width: "28px",
          }}
        >
          {num}
        </span>

        {/* Question */}
        <span
          style={{
            fontFamily: "var(--font-tasa)",
            fontWeight: 700,
            fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
            color: isOpen ? "rgb(192, 133, 82)" : "rgb(75, 46, 43)",
            lineHeight: 1.4,
            flex: 1,
            transition: "color 0.35s ease",
          }}
        >
          {faq.question}
        </span>

        {/* Toggle icon */}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: `1.5px solid ${isOpen ? "rgb(192,133,82)" : "rgba(192,133,82,0.3)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgb(192, 133, 82)",
            fontSize: "20px",
            lineHeight: 1,
            flexShrink: 0,
            backgroundColor: isOpen ? "rgba(192,133,82,0.08)" : "transparent",
            transition: "border-color 0.35s ease, background 0.35s ease",
          }}
        >
          +
        </motion.div>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="faq-ans-container" style={{ padding: "0 28px 28px 68px" }}>
              <div
                className="faq-ans-box"
                style={{
                  padding: "24px",
                  borderRadius: "14px",
                  backgroundColor: "rgba(192, 133, 82, 0.05)",
                  border: "1px solid rgba(192, 133, 82, 0.1)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-basic)",
                    fontSize: "14.5px",
                    lineHeight: 1.85,
                    color: "rgb(140, 90, 60)",
                    margin: 0,
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqAccordion() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Draw SVG path on scroll
      if (svgPathRef.current) {
        const len = svgPathRef.current.getTotalLength();
        gsap.set(svgPathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(svgPathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 30%",
            scrub: 1.5,
          },
        });
      }

      // FAQ items reveal
      gsap.fromTo(
        ".faq-item",
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.06,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 75%",
            once: true,
          },
        }
      );

      // Header reveal
      gsap.fromTo(
        ".faq-header-el",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-header",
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
      id="faq"
      style={{
        backgroundColor: "rgb(255, 248, 240)",
        padding: "120px 0 140px",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(192, 133, 82, 0.12)",
      }}
    >
      <style>{`
        .faq-item { opacity: 0; }
        .faq-header-el { opacity: 0; }
        @media (max-width: 480px) {
          .faq-btn {
            padding: 20px 16px 20px 8px !important;
            gap: 12px !important;
          }
          .faq-ans-container {
            padding: 0 12px 20px 28px !important;
          }
          .faq-ans-box {
            padding: 16px 12px !important;
          }
          .faq-cta {
            padding: 24px 20px !important;
          }
        }
      `}</style>

      {/* Decorative SVG background */}
      <svg
        aria-hidden="true"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          ref={svgPathRef}
          d="M 1500 100 C 1200 200, 800 50, 500 250 C 300 380, 100 300, -100 400"
          stroke="rgba(192, 133, 82, 0.12)"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="1380" cy="80" r="2" fill="rgba(192,133,82,0.25)" />
        <circle cx="200" cy="400" r="1.5" fill="rgba(192,133,82,0.2)" />
        <circle cx="720" cy="200" r="1" fill="rgba(192,133,82,0.15)" />
      </svg>

      {/* Large ambient circle accent */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          border: "1px solid rgba(192,133,82,0.1)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "860px",
          margin: "0 auto",
          padding: "0 clamp(20px, 4vw, 60px)",
        }}
      >
        {/* ── HEADER ── */}
        <div className="faq-header" style={{ marginBottom: "72px" }}>
          <p className="faq-header-el" style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.3em", color: "rgb(192, 133, 82)", textTransform: "uppercase", margin: "0 0 20px" }}>
            // CONCIERGE HELP
          </p>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
            <h2
              className="faq-header-el"
              style={{
                fontFamily: "var(--font-tasa)",
                fontWeight: 900,
                fontSize: "clamp(2.5rem, 5.5vw, 4.2rem)",
                lineHeight: 1,
                color: "rgb(75, 46, 43)",
                letterSpacing: "-0.03em",
                margin: 0,
              }}
            >
              EVERY QUESTION
              <br />
              <span style={{ fontStyle: "italic", fontFamily: "Georgia, serif", fontWeight: 400, color: "rgb(192, 133, 82)" }}>
                answered.
              </span>
            </h2>

            <p
              className="faq-header-el"
              style={{
                fontFamily: "var(--font-basic)",
                fontSize: "14px",
                color: "rgb(140, 90, 60)",
                lineHeight: 1.7,
                margin: 0,
                maxWidth: "260px",
                paddingBottom: "8px",
              }}
            >
              {faqs.length} questions, zero ambiguity. Your clarity is our job.
            </p>
          </div>

          <div className="faq-header-el" style={{ width: "100%", height: "1px", backgroundColor: "rgba(192,133,82,0.2)", marginTop: "32px" }} />
        </div>

        {/* ── FAQ LIST ── */}
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {/* ── BOTTOM CTA ── */}
        <div
          className="faq-cta"
          style={{
            marginTop: "72px",
            padding: "40px",
            borderRadius: "20px",
            border: "1px solid rgba(192, 133, 82, 0.2)",
            background: "linear-gradient(135deg, rgba(255,248,240,0.9) 0%, rgba(240,225,208,0.6) 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <p style={{ fontFamily: "var(--font-tasa)", fontWeight: 900, fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", color: "rgb(75, 46, 43)", margin: "0 0 8px", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              Still have questions?
            </p>
            <p style={{ fontFamily: "var(--font-basic)", fontSize: "14px", color: "rgb(140, 90, 60)", margin: 0, lineHeight: 1.6 }}>
              Talk directly to Salem. No forms, no waiting.
            </p>
          </div>
          <a
            href="https://wa.me/919128006318?text=Hi%20Reiz%20Media%2C%20I%20have%20a%20question."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px 28px",
              borderRadius: "100px",
              backgroundColor: "rgb(75, 46, 43)",
              color: "rgb(255, 248, 240)",
              fontFamily: "var(--font-tasa)",
              fontWeight: 800,
              fontSize: "11px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "background 0.3s ease",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgb(192, 133, 82)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgb(75, 46, 43)";
            }}
          >
            ASK ON WHATSAPP →
          </a>
        </div>
      </div>
    </section>
  );
}
