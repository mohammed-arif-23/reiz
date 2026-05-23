"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import gsap from "gsap";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";

const NAV_LINKS = [
  { label: "WORK", target: "#metrics" },
  { label: "PROCESS", target: "#protocol" },
  { label: "PRICING", target: "#pricing" },
  { label: "CONTACT", target: "#contact" },
];

/* ── Hover-underline nav link ── */
function NavLink({
  label,
  target,
  onNav,
}: {
  label: string;
  target: string;
  onNav: (e: React.MouseEvent<HTMLAnchorElement>, t: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={target}
      onClick={(e) => onNav(e, target)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        fontFamily: "var(--font-tasa)",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.18em",
        color: "rgb(75, 46, 43)",
        textDecoration: "none",
        paddingBottom: "3px",
        whiteSpace: "nowrap",
      }}
    >
      {label}
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "1.5px",
          backgroundColor: "rgb(192, 133, 82)",
          transformOrigin: "left",
          willChange: "transform",
        }}
      />
    </a>
  );
}

/* ── Magnetic CTA pill ── */
function CTAButton({
  onNav,
}: {
  onNav: (e: React.MouseEvent<HTMLAnchorElement>, t: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href="#contact"
      onClick={(e) => onNav(e, "#contact")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 0.98 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        paddingLeft: "20px",
        paddingRight: "20px",
        paddingTop: "9px",
        paddingBottom: "9px",
        borderRadius: "9999px",
        backgroundColor: hovered ? "rgb(192, 133, 82)" : "rgb(75, 46, 43)",
        color: "rgb(255, 248, 240)",
        border: "none",
        fontFamily: "var(--font-tasa)",
        fontSize: "10px",
        fontWeight: 800,
        letterSpacing: "0.2em",
        textDecoration: "none",
        cursor: "pointer",
        boxShadow: hovered ? "0 8px 24px rgba(192, 133, 82, 0.25)" : "0 4px 12px rgba(75, 46, 43, 0.08)",
        transition: "background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        whiteSpace: "nowrap",
        willChange: "transform",
      }}
      data-cursor="grow"
    >
      START NOW
      {/* Arrow dot */}
      <span style={{
        display: "inline-flex",
        width: 16,
        height: 16,
        borderRadius: "50%",
        backgroundColor: hovered ? "rgb(75, 46, 43)" : "rgb(192, 133, 82)",
        alignItems: "center",
        justifyContent: "center",
        transition: "background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        flexShrink: 0,
      }}>
        <motion.svg
          width="7"
          height="7"
          viewBox="0 0 7 7"
          fill="none"
          animate={{ rotate: hovered ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <path d="M1 6L6 1M6 1H2M6 1V5" stroke="rgb(255, 248, 240)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </span>
    </motion.a>
  );
}

/* ── Hamburger → X SVG ── */
function Hamburger({ open }: { open: boolean }) {
  const l1 = useRef<SVGLineElement>(null);
  const l2 = useRef<SVGLineElement>(null);

  useEffect(() => {
    if (!l1.current || !l2.current) return;
    if (open) {
      gsap.to(l1.current, { attr: { x1: 3, y1: 3, x2: 21, y2: 21 }, duration: 0.3, ease: "power4.out" });
      gsap.to(l2.current, { attr: { x1: 21, y1: 3, x2: 3, y2: 21 }, duration: 0.3, ease: "power4.out" });
    } else {
      gsap.to(l1.current, { attr: { x1: 4, y1: 8, x2: 20, y2: 8 }, duration: 0.3, ease: "power4.out" });
      gsap.to(l2.current, { attr: { x1: 4, y1: 16, x2: 20, y2: 16 }, duration: 0.3, ease: "power4.out" });
    }
  }, [open]);

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <line ref={l1} x1="4" y1="8" x2="20" y2="8" stroke="rgb(75, 46, 43)" strokeWidth="1.5" strokeLinecap="round" />
      <line ref={l2} x1="4" y1="16" x2="20" y2="16" stroke="rgb(75, 46, 43)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function BrandHeader() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 40;
      setScrolled(past);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (scrolled) {
      setMenuOpen(false);
    }
  }, [scrolled]);

  const onNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
      e.preventDefault();
      setMenuOpen(false);
      const el = document.querySelector(target);
      if (!el) return;
      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(el, { offset: -80, duration: 1.4 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const isCompressed = isMobile ? true : (scrolled && !hovered);

  return (
    <>
      {/* Floating pill wrapper — centered */}
      <div
        style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 999,
          width: "calc(100% - 40px)",
          maxWidth: "800px",
          pointerEvents: "none",
        }}
      >
        <motion.div
          ref={pillRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            pointerEvents: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: (isCompressed && !isMobile) ? "center" : "space-between",
            width: "100%",
            margin: "0 auto",
            borderRadius: 9999,
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(40px) saturate(220%)",
            WebkitBackdropFilter: "blur(40px) saturate(220%)",
            border: "1px solid rgba(140, 90, 60, 0.15)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.4), inset 0 -1px 0 rgba(255, 255, 255, 0.1), 0 12px 40px rgba(75, 46, 43, 0.12), 0 2px 10px rgba(75, 46, 43, 0.05)",
          }}
          animate={{
            maxWidth: isCompressed ? (isMobile ? 280 : 180) : 800,
            paddingLeft: isCompressed ? 16 : 24,
            paddingRight: isCompressed ? 16 : 24,
            paddingTop: isCompressed ? 8 : 14,
            paddingBottom: isCompressed ? 8 : 14,
          }}
          transition={{
            type: "spring" as const,
            stiffness: 260,
            damping: 28,
            mass: 0.9,
          }}
        >
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => onNav(e, "#hero")}
            style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}
          >
            <span style={{ fontFamily: "var(--font-tasa)", fontWeight: 900, fontSize: "14px", letterSpacing: "0.18em", color: "rgb(75, 46, 43)", lineHeight: 1 }}>
              REIZ MEDIA
            </span>
          </motion.a>

          {/* Desktop Nav links */}
          <AnimatePresence>
            {!isCompressed && (
              <motion.nav
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="hidden md:flex"
                style={{ display: "flex", alignItems: "center", gap: "36px", overflow: "hidden", whiteSpace: "nowrap" }}
              >
                {NAV_LINKS.map((item) => (
                  <NavLink key={item.label} label={item.label} target={item.target} onNav={onNav} />
                ))}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Magnetic CTA button */}
          <AnimatePresence>
            {!isCompressed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="hidden md:flex"
                style={{ overflow: "hidden" }}
              >
                <CTAButton onNav={onNav} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hamburger button on Mobile */}
          <AnimatePresence>
            {(!isCompressed || isMobile) && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="md:hidden"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                style={{ background: "none", border: "none", cursor: "pointer", padding: 4, zIndex: 1001 }}
              >
                <Hamburger open={menuOpen} />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Mobile full-screen navigation overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              top: "90px",
              left: "20px",
              right: "20px",
              zIndex: 998,
              backgroundColor: "rgba(255, 248, 240, 0.97)",
              backdropFilter: "blur(40px) saturate(220%)",
              WebkitBackdropFilter: "blur(40px) saturate(220%)",
              border: "1px solid rgba(192, 133, 82, 0.25)",
              borderRadius: "28px",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45), 0 32px 80px rgba(75, 46, 43, 0.2)",
              padding: "40px 32px 36px",
              willChange: "transform, opacity",
            }}
            className="md:hidden"
          >
            <nav style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {NAV_LINKS.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.target}
                    onClick={(e) => onNav(e, item.target)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      fontFamily: "var(--font-tasa)",
                      fontSize: "14px",
                      fontWeight: 800,
                      letterSpacing: "0.22em",
                      color: "rgb(75, 46, 43)",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderBottom: "1px solid rgba(192, 133, 82, 0.15)",
                      paddingBottom: "14px",
                    }}
                  >
                    <span>{item.label}</span>
                    <span style={{ fontFamily: "monospace", fontSize: "9px", color: "rgb(192, 133, 82)", opacity: 0.8 }}>
                      0{i + 1}
                    </span>
                  </motion.a>
                ))}
              </div>

              {/* Bottom CTA in Mobile Menu */}
              <motion.a
                href="#contact"
                onClick={(e) => onNav(e, "#contact")}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  borderRadius: "100px",
                  backgroundColor: "rgb(75, 46, 43)",
                  color: "rgb(255, 248, 240)",
                  fontFamily: "var(--font-tasa)",
                  fontSize: "11px",
                  fontWeight: 900,
                  letterSpacing: "0.2em",
                  textDecoration: "none",
                  marginTop: "8px",
                  boxShadow: "0 8px 24px rgba(75, 46, 43, 0.15)",
                }}
              >
                START SCALING NOW →
              </motion.a>

              {/* Contact metadata info footer inside mobile menu */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: (NAV_LINKS.length + 1) * 0.06, duration: 0.5 }}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "monospace",
                  fontSize: "8px",
                  color: "rgb(140, 90, 60)",
                  marginTop: "16px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                <span>SALEM, IN</span>
                <span>HELLO@REIZMEDIA.COM</span>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes header-ping {
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </>
  );
}
