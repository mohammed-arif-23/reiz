"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Types ─────────────────────────────────────────────────────────────── */
type FormState = {
  name: string;
  email: string;
  phone: string;
  link: string;
};

/* ── Floating Label Field ───────────────────────────────────────────────── */
function FloatingField({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  optional = false,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  optional?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div style={{ position: "relative", paddingBottom: "2px" }}>
      {/* Floating label */}
      <motion.label
        htmlFor={id}
        animate={{
          y: lifted ? -18 : 0,
          scale: lifted ? 0.78 : 1,
          color: focused
            ? "rgb(192, 133, 82)"
            : lifted
            ? "rgb(140, 90, 60)"
            : "rgba(75, 46, 43, 0.45)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        style={{
          position: "absolute",
          top: "14px",
          left: 0,
          fontFamily: "var(--font-basic)",
          fontSize: "14px",
          pointerEvents: "none",
          transformOrigin: "left center",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        {label}
        {optional && (
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "9px",
              letterSpacing: "0.12em",
              color: "rgba(140,90,60,0.5)",
              textTransform: "uppercase",
            }}
          >
            optional
          </span>
        )}
      </motion.label>

      {/* Input */}
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        autoComplete="off"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          background: "transparent",
          border: "none",
          outline: "none",
          color: "rgb(75, 46, 43)",
          fontFamily: "var(--font-basic)",
          fontSize: "15px",
          paddingTop: "28px",
          paddingBottom: "8px",
          position: "relative",
          zIndex: 1,
          boxSizing: "border-box",
        }}
      />

      {/* Border line */}
      <span style={{ display: "block", position: "relative", height: "1.5px" }}>
        <span
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(192, 133, 82, 0.2)",
          }}
        />
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.38, ease: "easeOut" }}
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

/* ── Success State ──────────────────────────────────────────────────────── */
function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        padding: "48px 0 24px",
        textAlign: "center",
      }}
    >
      {/* Animated check circle */}
      <div
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          border: "1.5px solid rgba(192,133,82,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Pulse ring */}
        <motion.div
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: "1px solid rgba(192,133,82,0.5)",
          }}
        />
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <motion.polyline
            points="7,16 13,22 25,10"
            stroke="rgb(192,133,82)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          />
        </svg>
      </div>

      <div>
        <p
          style={{
            fontFamily: "var(--font-tasa)",
            fontWeight: 900,
            fontSize: "1.5rem",
            color: "rgb(75, 46, 43)",
            margin: "0 0 8px",
            letterSpacing: "-0.02em",
          }}
        >
          We&apos;ll be in touch.
        </p>
        <p
          style={{
            fontFamily: "var(--font-basic)",
            fontSize: "14px",
            color: "rgb(140, 90, 60)",
            margin: 0,
            lineHeight: 1.7,
          }}
        >
          Expect a call from our team within 24 hours.
          <br />
          In the meantime, follow us on Instagram.
        </p>
      </div>

      <a
        href="https://instagram.com/reizmedia"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "11px 24px",
          borderRadius: "100px",
          border: "1.5px solid rgba(192,133,82,0.35)",
          color: "rgb(192,133,82)",
          fontFamily: "var(--font-tasa)",
          fontWeight: 800,
          fontSize: "10px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          textDecoration: "none",
          transition: "background 0.25s ease, color 0.25s ease",
        }}
        onMouseEnter={(e) => {
          const a = e.currentTarget as HTMLAnchorElement;
          a.style.background = "rgb(192,133,82)";
          a.style.color = "rgb(255,248,240)";
        }}
        onMouseLeave={(e) => {
          const a = e.currentTarget as HTMLAnchorElement;
          a.style.background = "transparent";
          a.style.color = "rgb(192,133,82)";
        }}
      >
        @reizmedia
      </a>

      <button
        onClick={onClose}
        style={{
          background: "transparent",
          border: "none",
          fontFamily: "monospace",
          fontSize: "10px",
          letterSpacing: "0.15em",
          color: "rgba(140,90,60,0.5)",
          textTransform: "uppercase",
          cursor: "pointer",
          marginTop: "4px",
          padding: "8px 16px",
          transition: "color 0.2s ease",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.color = "rgb(140,90,60)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.color = "rgba(140,90,60,0.5)")
        }
      >
        CLOSE
      </button>
    </motion.div>
  );
}

/* ── Main Modal Component ───────────────────────────────────────────────── */
export default function ScrollModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    link: "",
  });
  const hasTriggered = useRef(false);

  const updateField = useCallback(
    (field: keyof FormState) => (val: string) =>
      setForm((prev) => ({ ...prev, [field]: val })),
    []
  );

  /* Scroll listener – fires once at 50% scroll depth */
  useEffect(() => {
    const onScroll = () => {
      if (hasTriggered.current) return;
      const scrolled =
        window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight);
      if (scrolled >= 0.5) {
        hasTriggered.current = true;
        setIsOpen(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll when modal is open */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* Esc key to close */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setDismissed(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (dismissed && !isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            key="sm-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleClose}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10000,
              backgroundColor: "rgba(75, 46, 43, 0.55)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
            }}
          />

          {/* ── Modal Panel ── */}
          <motion.div
            key="sm-panel"
            initial={{ opacity: 0, scale: 0.94, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 40 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Request a call"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10001,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                pointerEvents: "auto",
                width: "min(560px, calc(100vw - 32px))",
                maxHeight: "calc(100vh - 48px)",
                overflowY: "auto",
                borderRadius: "28px",
                backgroundColor: "rgb(255, 248, 240)",
                border: "1px solid rgba(192, 133, 82, 0.2)",
                boxShadow: "0 40px 100px rgba(75,46,43,0.25), 0 8px 32px rgba(75,46,43,0.12)",
                position: "relative",
              }}
            >
            {/* Decorative top band */}
            <div
              style={{
                height: "4px",
                borderRadius: "28px 28px 0 0",
                background:
                  "linear-gradient(90deg, rgb(192,133,82) 0%, rgb(140,90,60) 100%)",
              }}
            />

            {/* Inner content */}
            <div className="sm-content-box" style={{ padding: "40px 44px 44px" }}>
              {/* Close button */}
              <button
                onClick={handleClose}
                aria-label="Close modal"
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(192,133,82,0.25)",
                  background: "transparent",
                  color: "rgba(75,46,43,0.5)",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "border-color 0.2s ease, color 0.2s ease, background 0.2s ease",
                  lineHeight: 1,
                }}
                onMouseEnter={(e) => {
                  const b = e.currentTarget as HTMLButtonElement;
                  b.style.borderColor = "rgba(192,133,82,0.6)";
                  b.style.color = "rgb(75,46,43)";
                  b.style.background = "rgba(192,133,82,0.07)";
                }}
                onMouseLeave={(e) => {
                  const b = e.currentTarget as HTMLButtonElement;
                  b.style.borderColor = "rgba(192,133,82,0.25)";
                  b.style.color = "rgba(75,46,43,0.5)";
                  b.style.background = "transparent";
                }}
              >
                ×
              </button>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <SuccessView key="success" onClose={handleClose} />
                ) : (
                  <motion.div
                    key="form-view"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                  >
                    {/* Header */}
                    <div style={{ marginBottom: "32px" }}>
                      {/* Eyebrow */}
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "5px 12px",
                          borderRadius: "100px",
                          border: "1px solid rgba(192,133,82,0.25)",
                          backgroundColor: "rgba(192,133,82,0.06)",
                          marginBottom: "18px",
                        }}
                      >
                        <span
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            backgroundColor: "rgb(192,133,82)",
                            flexShrink: 0,
                            animation: "sm-pulse 1.8s ease-in-out infinite",
                          }}
                        />
                        <span
                          style={{
                            fontFamily: "monospace",
                            fontSize: "9px",
                            letterSpacing: "0.22em",
                            color: "rgb(192,133,82)",
                            textTransform: "uppercase",
                          }}
                        >
                          FREE STRATEGY CALL
                        </span>
                      </div>

                      <h2
                        className="sm-title"
                        style={{
                          fontFamily: "var(--font-tasa)",
                          fontWeight: 900,
                          fontSize: "clamp(1.7rem, 4vw, 2.4rem)",
                          lineHeight: 1.05,
                          letterSpacing: "-0.03em",
                          color: "rgb(75, 46, 43)",
                          margin: "0 0 12px",
                        }}
                      >
                        Ready to{" "}
                        <span
                          style={{
                            color: "transparent",
                            WebkitTextStroke: "1.5px rgb(192,133,82)",
                          }}
                        >
                          Scale?
                        </span>
                      </h2>

                      <p
                        style={{
                          fontFamily: "var(--font-basic)",
                          fontSize: "14px",
                          color: "rgb(140, 90, 60)",
                          lineHeight: 1.7,
                          margin: 0,
                        }}
                      >
                        Request a call and we&apos;ll get back to you.
                      </p>
                    </div>

                    {/* Form */}
                    <form
                      onSubmit={handleSubmit}
                      style={{ display: "flex", flexDirection: "column", gap: "22px" }}
                    >
                      <FloatingField
                        id="sm-name"
                        label="Your Name"
                        value={form.name}
                        onChange={updateField("name")}
                        required
                      />
                      <FloatingField
                        id="sm-email"
                        label="Email Address"
                        type="email"
                        value={form.email}
                        onChange={updateField("email")}
                        required
                      />
                      <FloatingField
                        id="sm-phone"
                        label="Phone / WhatsApp Number"
                        type="tel"
                        value={form.phone}
                        onChange={updateField("phone")}
                        required
                      />
                      <FloatingField
                        id="sm-link"
                        label="Website / Social Link"
                        type="url"
                        value={form.link}
                        onChange={updateField("link")}
                        optional
                      />

                      {/* Submit button */}
                      <div style={{ marginTop: "8px" }}>
                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.015 }}
                          whileTap={{ scale: 0.975 }}
                          style={{
                            width: "100%",
                            padding: "18px 32px",
                            borderRadius: "100px",
                            border: "none",
                            background:
                              "linear-gradient(135deg, rgb(192,133,82) 0%, rgb(140,90,60) 100%)",
                            color: "rgb(255, 248, 240)",
                            fontFamily: "var(--font-tasa)",
                            fontWeight: 900,
                            fontSize: "12px",
                            letterSpacing: "0.18em",
                            textTransform: "uppercase",
                            cursor: "pointer",
                            boxShadow: "0 8px 32px rgba(192,133,82,0.3)",
                            position: "relative",
                            overflow: "hidden",
                            transition: "box-shadow 0.3s ease",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.boxShadow =
                              "0 14px 44px rgba(192,133,82,0.45)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.boxShadow =
                              "0 8px 32px rgba(192,133,82,0.3)";
                          }}
                        >
                          REQUEST A CALL →
                        </motion.button>
                      </div>

                      {/* Trust note */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "7px",
                          marginTop: "2px",
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <rect
                            x="1"
                            y="5"
                            width="10"
                            height="7"
                            rx="1.5"
                            stroke="rgba(140,90,60,0.5)"
                            strokeWidth="1"
                          />
                          <path
                            d="M3.5 5V3.5a2.5 2.5 0 015 0V5"
                            stroke="rgba(140,90,60,0.5)"
                            strokeWidth="1"
                            strokeLinecap="round"
                          />
                          <circle cx="6" cy="8.5" r="1" fill="rgba(140,90,60,0.5)" />
                        </svg>
                        <span
                          style={{
                            fontFamily: "var(--font-basic)",
                            fontSize: "11.5px",
                            color: "rgba(140,90,60,0.65)",
                          }}
                        >
                          Your information is secure and will never be shared.
                        </span>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            </div>
          </motion.div>

          <style>{`
            @keyframes sm-pulse {
              0%, 100% { opacity: 1; transform: scale(1); }
              50% { opacity: 0.5; transform: scale(1.4); }
            }
            @media (max-width: 580px) {
              .sm-content-box {
                padding: 32px 20px 24px !important;
              }
              .sm-title {
                font-size: 1.5rem !important;
              }
            }
          `}</style>
        </>
      )}
    </AnimatePresence>
  );
}
