"use client";

import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type FormState = {
  name: string;
  email: string;
  message: string;
};

/* Floating Label Input */
function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  required,
  isTextarea,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
  isTextarea?: boolean;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const lifted = isFocused || value.length > 0;

  const sharedStyle: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "rgb(75, 46, 43)",
    fontFamily: "var(--font-basic)",
    fontSize: "15px",
    paddingTop: "24px",
    paddingBottom: "8px",
    resize: "none",
    position: "relative",
    zIndex: 1,
  };

  return (
    <div
      style={{
        position: "relative",
        marginBottom: "4px",
        padding: "0 0 2px",
      }}
    >
      <motion.label
        htmlFor={id}
        animate={{
          y: lifted ? -14 : 20,
          scale: lifted ? 0.8 : 1,
          color: isFocused ? "rgb(192, 133, 82)" : "rgba(75, 46, 43, 0.45)",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        style={{
          position: "absolute",
          left: 0,
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          fontSize: "14px",
          pointerEvents: "none",
          transformOrigin: "left center",
          zIndex: 2,
        }}
      >
        {label}
      </motion.label>

      {isTextarea ? (
        <textarea
          id={id}
          rows={4}
          required={required}
          value={value}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          style={sharedStyle}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          style={sharedStyle}
        />
      )}

      {/* Border line */}
      <span style={{ display: "block", position: "relative", width: "100%", height: "1.5px" }}>
        <span style={{ position: "absolute", inset: 0, backgroundColor: "rgba(192, 133, 82, 0.25)" }} />
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isFocused ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgb(192, 133, 82)",
            transformOrigin: "left",
          }}
        />
      </span>
    </div>
  );
}

/* Animated Checkmark */
function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        padding: "60px 0",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          border: "1.5px solid rgba(192,133,82,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <motion.polyline
            points="6,14 12,20 22,8"
            stroke="rgb(192,133,82)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          />
        </svg>
      </div>
      <div>
        <p style={{ fontFamily: "var(--font-tasa)", fontWeight: 800, fontSize: "1.2rem", color: "rgb(75,46,43)", margin: "0 0 6px", letterSpacing: "-0.02em" }}>
          Message received.
        </p>
        <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.18em", color: "rgb(140, 90, 60)", textTransform: "uppercase", margin: 0 }}>
          WE&apos;LL BE IN TOUCH SHORTLY.
        </p>
      </div>
    </motion.div>
  );
}

const stats = [
  { value: "100K+", label: "Guaranteed Followers" },
  { value: "2 Days", label: "Monthly Shoot" },
  { value: "6 Mo", label: "Or We Work Free" },
];

export default function KineticFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const svgLineRef = useRef<SVGPathElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState<FormState>({ name: "", email: "", message: "" });

  const updateField = useCallback(
    (field: keyof FormState) =>
      (val: string) =>
        setFormState((prev) => ({ ...prev, [field]: val })),
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  useGSAP(
    () => {
      if (!footerRef.current) return;

      // Draw the decorative SVG line
      if (svgLineRef.current) {
        const len = svgLineRef.current.getTotalLength();
        gsap.set(svgLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(svgLineRef.current, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 75%",
            once: true,
          },
        });
      }

      // Reveal elements
      gsap.fromTo(
        ".kf-reveal",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    },
    { scope: footerRef, dependencies: [] }
  );

  return (
    <footer
      ref={footerRef}
      id="contact"
      style={{
        backgroundColor: "rgb(255, 248, 240)",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(192, 133, 82, 0.15)",
      }}
    >
      <style>{`
        .kf-reveal { opacity: 0; }
        @keyframes kf-grain {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.05; }
        }
        @keyframes kf-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .kf-stat-card:hover {
          border-color: rgba(192,133,82,0.4) !important;
          background: rgba(192,133,82,0.05) !important;
        }
        @media (max-width: 480px) {
          .kf-form-box {
            padding: 24px 20px !important;
          }
          .kf-bottom-strip {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 8px !important;
          }
        }
      `}</style>

      {/* Subtle grain */}
      <svg aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, animation: "kf-grain 4s ease-in-out infinite" }}>
        <filter id="kf-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#kf-grain)" />
      </svg>

      {/* Decorative background SVG elements */}
      <svg aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} viewBox="0 0 1440 800" preserveAspectRatio="none">
        <circle cx="100" cy="600" r="180" fill="none" stroke="rgba(192,133,82,0.07)" strokeWidth="1" />
        <circle cx="1380" cy="200" r="120" fill="none" stroke="rgba(192,133,82,0.06)" strokeWidth="1" />
        <circle cx="720" cy="50" r="60" fill="none" stroke="rgba(192,133,82,0.08)" strokeWidth="1" />
      </svg>

      {/* ── MAIN SECTION ── */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "clamp(72px, 10vw, 140px) clamp(20px, 4vw, 64px) 0",
        }}
      >
        {/* TOP EDITORIAL BLOCK */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginBottom: "96px",
          }}
        >
          <p className="kf-reveal" style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.35em", color: "rgb(192, 133, 82)", textTransform: "uppercase", margin: "0 0 24px" }}>
            // READY WHEN YOU ARE
          </p>

          <h2
            className="kf-reveal"
            style={{
              fontFamily: "var(--font-tasa)",
              fontWeight: 900,
              fontSize: "clamp(3.5rem, 9vw, 8rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.04em",
              color: "rgb(75, 46, 43)",
              margin: "0 0 24px",
              textTransform: "uppercase",
              position: "relative",
              display: "inline-block",
            }}
          >
            LET&apos;S BUILD
            <br />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "2px rgb(192, 133, 82)",
              }}
            >
              YOUR EMPIRE.
            </span>
          </h2>

          {/* Animated SVG underline */}
          <div className="kf-reveal" style={{ width: "min(600px, 80vw)", marginBottom: "32px" }}>
            <svg
              width="100%"
              height="8"
              viewBox="0 0 600 8"
              preserveAspectRatio="none"
              style={{ display: "block", overflow: "visible" }}
            >
              <path
                ref={svgLineRef}
                d="M 0 4 C 100 0, 200 8, 300 4 C 400 0, 500 8, 600 4"
                stroke="rgb(192, 133, 82)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p
            className="kf-reveal"
            style={{
              fontFamily: "var(--font-basic)",
              fontSize: "clamp(14px, 1.5vw, 16px)",
              lineHeight: 1.8,
              color: "rgb(140, 90, 60)",
              margin: "0 auto",
              maxWidth: "500px",
            }}
          >
            We take founders from invisible to inevitable. Two studio days. Done-for-you content machine. Contractual guarantee.
          </p>
        </div>

        {/* STATS ROW */}
        <div
          className="kf-reveal"
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "96px",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="kf-stat-card"
              style={{
                border: "1px solid rgba(192, 133, 82, 0.2)",
                padding: "20px 28px",
                borderRadius: "12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
                backgroundColor: "rgba(255,248,240,0.8)",
                transition: "border-color 0.3s ease, background 0.3s ease",
                minWidth: "140px",
              }}
            >
              <span style={{ fontFamily: "var(--font-tasa)", fontWeight: 900, fontSize: "1.8rem", color: "rgb(192, 133, 82)", letterSpacing: "-0.03em", lineHeight: 1 }}>
                {stat.value}
              </span>
              <span style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.15em", color: "rgb(140, 90, 60)", textTransform: "uppercase" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── TWO COLUMN: Form + Contact ── */}
        <div className="kf-main-grid">
          {/* LEFT: Contact info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            <div className="kf-reveal">
              <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.28em", color: "rgb(192,133,82)", textTransform: "uppercase", margin: "0 0 16px" }}>
                DIRECT LINE
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* WhatsApp */}
                <a
                  href="https://wa.me/919128006318"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    textDecoration: "none",
                    padding: "16px 20px",
                    borderRadius: "12px",
                    border: "1px solid rgba(192,133,82,0.18)",
                    backgroundColor: "rgba(192,133,82,0.03)",
                    transition: "border-color 0.3s ease, background 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(192,133,82,0.4)";
                    (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(192,133,82,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(192,133,82,0.18)";
                    (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(192,133,82,0.03)";
                  }}
                >
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", backgroundColor: "rgba(192,133,82,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="rgb(192,133,82)">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-tasa)", fontWeight: 700, fontSize: "13px", color: "rgb(75,46,43)", margin: "0 0 2px", letterSpacing: "0.01em" }}>WhatsApp</p>
                    <p style={{ fontFamily: "monospace", fontSize: "11px", color: "rgb(140,90,60)", margin: 0, letterSpacing: "0.05em" }}>wa.me/919128006318</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/reizmedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    textDecoration: "none",
                    padding: "16px 20px",
                    borderRadius: "12px",
                    border: "1px solid rgba(192,133,82,0.18)",
                    backgroundColor: "rgba(192,133,82,0.03)",
                    transition: "border-color 0.3s ease, background 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(192,133,82,0.4)";
                    (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(192,133,82,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(192,133,82,0.18)";
                    (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(192,133,82,0.03)";
                  }}
                >
                  <div style={{ width: "40px", height: "40px", borderRadius: "10px", backgroundColor: "rgba(192,133,82,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="rgb(192,133,82)">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-tasa)", fontWeight: 700, fontSize: "13px", color: "rgb(75,46,43)", margin: "0 0 2px", letterSpacing: "0.01em" }}>Instagram</p>
                    <p style={{ fontFamily: "monospace", fontSize: "11px", color: "rgb(140,90,60)", margin: 0, letterSpacing: "0.05em" }}>@reizmedia</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Quick action CTA */}
            <div className="kf-reveal">
              <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.28em", color: "rgb(192,133,82)", textTransform: "uppercase", margin: "0 0 16px" }}>
                SKIP THE FORM
              </p>
              <a
                href="https://wa.me/919128006318?text=Hi%20Reiz%20Media%2C%20I%27d%20like%20to%20book%20a%20Vision%20Session."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "18px 32px",
                  borderRadius: "100px",
                  backgroundColor: "rgb(75, 46, 43)",
                  color: "rgb(255, 248, 240)",
                  fontFamily: "var(--font-tasa)",
                  fontWeight: 800,
                  fontSize: "12px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "background 0.3s ease, box-shadow 0.3s ease",
                  boxShadow: "0 8px 32px rgba(75,46,43,0.2)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgb(192, 133, 82)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 12px 40px rgba(192,133,82,0.35)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgb(75, 46, 43)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 32px rgba(75,46,43,0.2)";
                }}
              >
                BOOK ON WHATSAPP →
              </a>
            </div>
          </div>

          {/* RIGHT: Contact form */}
          <div className="kf-reveal">
            <div
              className="kf-form-box"
              style={{
                padding: "40px",
                borderRadius: "20px",
                border: "1px solid rgba(192, 133, 82, 0.2)",
                background: "rgba(240,225,208,0.3)",
                backdropFilter: "blur(12px)",
              }}
            >
              <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.28em", color: "rgb(192,133,82)", textTransform: "uppercase", margin: "0 0 28px" }}>
                SEND A MESSAGE
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <SuccessState />
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    style={{ display: "flex", flexDirection: "column", gap: "28px" }}
                  >
                    <FloatingInput id="kf-name" label="Your name" value={formState.name} onChange={updateField("name")} required />
                    <FloatingInput id="kf-email" label="Email address" type="email" value={formState.email} onChange={updateField("email")} required />
                    <FloatingInput id="kf-message" label="Tell us about your goals" value={formState.message} onChange={updateField("message")} required isTextarea />

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      style={{
                        marginTop: "8px",
                        padding: "16px 32px",
                        borderRadius: "100px",
                        border: "none",
                        background: "rgb(75, 46, 43)",
                        color: "rgb(255, 248, 240)",
                        fontFamily: "var(--font-tasa)",
                        fontWeight: 800,
                        fontSize: "11px",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        width: "100%",
                        transition: "background 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgb(192,133,82)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgb(75, 46, 43)";
                      }}
                    >
                      SEND MESSAGE →
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM STRIP ── */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: "96px",
          borderTop: "1px solid rgba(192, 133, 82, 0.15)",
        }}
      >
        <div
          className="kf-bottom-strip"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "24px clamp(20px, 4vw, 64px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.1em", color: "rgba(75,46,43,0.4)" }}>
            © 2025 REIZ MEDIA SALEM. ALL RIGHTS RESERVED.
          </span>
          <span style={{ fontFamily: "monospace", fontSize: "9px", letterSpacing: "0.1em", color: "rgb(192,133,82)", opacity: 0.7 }}>
            CRAFTED FOR DOMINATION
          </span>
        </div>
      </div>

      <style>{`
        .kf-main-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 64px;
          align-items: start;
          margin-bottom: 0;
        }
        @media (max-width: 860px) {
          .kf-main-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
        }
      `}</style>
    </footer>
  );
}
