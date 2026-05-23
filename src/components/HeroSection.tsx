"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CYCLING_WORDS = ["BRAND", "AUTHORITY", "INFLUENCE", "LEGACY"];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [coords, setCoords] = useState({ lat: "11.6643", lng: "78.1460" });
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  // ── Word cycler timer ────────────────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_WORDS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // ── Mouse 3D perspective tilt + coords tracker ────────────────────────────
  useEffect(() => {
    let raf: number;
    const onMove = (e: MouseEvent) => {
      const { innerWidth: W, innerHeight: H } = window;
      const nx = e.clientX / W - 0.5;
      const ny = e.clientY / H - 0.5;
      mouse.current.tx = nx;
      mouse.current.ty = ny;
      setCoords({
        lat: (11.6643 + ny * 0.006).toFixed(4),
        lng: (78.1460 + nx * 0.006).toFixed(4),
      });
    };

    const frame = () => {
      const m = mouse.current;
      m.x += (m.tx - m.x) * 0.06;
      m.y += (m.ty - m.y) * 0.06;

      if (sectionRef.current) {
        sectionRef.current.style.transform = `perspective(2000px) rotateX(${-m.y * 6}deg) rotateY(${m.x * 6}deg)`;
      }
      if (grainRef.current) {
        grainRef.current.style.transform = `translate(${m.x * 15}px, ${m.y * 15}px)`;
      }
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("mousemove", onMove);
    frame();
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // ── GSAP entry + scroll dispersal animations ──────────────────────────────
  useGSAP(() => {
    // Reveal all hero container blocks on load
    gsap.fromTo(
      ".hero-reveal",
      { opacity: 0, y: 40, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.3,
      }
    );

    // Scroll parallax scattering effect on scroll down
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.0,
      },
    });

    tl.to(".hero-line-1", {
      x: -30,
      y: -20,
      ease: "none",
    }, 0);

    tl.to(".hero-line-2", {
      y: -15,
      ease: "none",
    }, 0);

    tl.to(".hero-line-3", {
      x: 30,
      y: -20,
      ease: "none",
    }, 0);
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-40 pb-16 overflow-hidden select-none will-change-transform"
      style={{
        background: "rgb(255, 248, 240)",
        borderBottom: "1px solid rgba(140, 90, 60, 0.25)",
        transformStyle: "preserve-3d",
      }}
    >
      {/* ── Film Grain Overlay ── */}
      <div
        ref={grainRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ zIndex: 0, opacity: 0.065 }}
      >
        <svg viewBox="0 0 300 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="hero-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.20 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-grain)" />
        </svg>
      </div>

      {/* ── Giant Organic Floating Background Blobs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 50, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full hero-glow-1"
          style={{
            top: "12%",
            left: "15%",
            width: "550px",
            height: "550px",
            background: "rgb(192, 133, 82)",
            opacity: 0.08,
            filter: "blur(130px)",
            willChange: "transform",
          }}
        />
        <motion.div
          animate={{
            x: [0, -70, 50, 0],
            y: [0, 80, -60, 0],
            scale: [1, 0.92, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full hero-glow-2"
          style={{
            bottom: "15%",
            right: "15%",
            width: "480px",
            height: "480px",
            background: "rgb(140, 90, 60)",
            opacity: 0.1,
            filter: "blur(110px)",
            willChange: "transform",
          }}
        />
      </div>

      {/* ── Background Geometric Grid Overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          backgroundImage: "linear-gradient(to right, rgba(140, 90, 60, 0.25) 0.5px, transparent 0.5px), linear-gradient(to bottom, rgba(140, 90, 60, 0.25) 0.5px, transparent 0.5px)",
          backgroundSize: "64px 64px",
          opacity: 0.08,
        }}
      />

      {/* ── Corner Design Marks ── */}
      {[
        "top-8 left-8 border-t-[1.5px] border-l-[1.5px]",
        "top-8 right-8 border-t-[1.5px] border-r-[1.5px]",
        "bottom-28 left-8 border-b-[1.5px] border-l-[1.5px]",
        "bottom-28 right-8 border-b-[1.5px] border-r-[1.5px]",
      ].map((cls, i) => (
        <div key={i} className={`absolute w-5 h-5 border-secondary-sage pointer-events-none ${cls}`} style={{ zIndex: 1 }} />
      ))}

      {/* ════════════════════════════════════════
          CENTERED HERO CORE CONTENT
          ════════════════════════════════════════ */}
      <div
        className="relative flex-1 flex flex-col justify-center items-center text-center max-w-7xl mx-auto px-6 w-full hero-content-container"
        style={{ zIndex: 2 }}
      >


        {/* Cinematic Centered Headline Block */}
        <h1
          className="hero-reveal select-none flex flex-col items-center w-full"
          style={{
            lineHeight: 0.95,
            color: "rgb(75, 46, 43)",
            margin: 0,
          }}
        >
          {/* Line 1 */}
          <span
            className="hero-line-1 block font-extrabold"
            style={{
              fontFamily: "var(--font-tasa)",
              fontSize: "clamp(1.6rem, 7.5vw, 6.5rem)",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              willChange: "transform",
            }}
          >
            WE MAKE YOUR
          </span>

          {/* Line 2: Scrolling wipe / blur word cycler */}
          <div
            className="hero-line-2 w-full flex items-center justify-center"
            style={{
              position: "relative",
              fontSize: "clamp(1.8rem, 8.5vw, 7.8rem)",
              height: "1.15em",
              overflow: "hidden",
              margin: "0.1em 0",
              willChange: "transform",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={CYCLING_WORDS[wordIndex]}
                initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute text-center font-black"
                style={{
                  display: "inline-block",
                  fontFamily: "var(--font-tasa)",
                  lineHeight: 1,
                  color: "rgb(192, 133, 82)",
                  willChange: "transform, opacity, filter",
                  letterSpacing: "-0.03em",
                }}
              >
                {CYCLING_WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Line 3: Highlighted keywords */}
          <span
            className="hero-line-3 flex items-center gap-[0.2em] flex-wrap justify-center"
            style={{
              willChange: "transform",
              fontSize: "clamp(1.8rem, 8vw, 7.2rem)",
            }}
          >
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontWeight: 400,
                textTransform: "lowercase",
                color: "rgb(192, 133, 82)",
                paddingRight: "0.08em",
                borderBottom: "2px solid rgb(192, 133, 82)",
                paddingBottom: "2px",
              }}
            >
              impossible
            </span>
            <span
              style={{
                fontFamily: "var(--font-tasa)",
                fontWeight: 900,
                color: "rgb(75, 46, 43)",
                letterSpacing: "-0.03em",
              }}
            >
              TO
            </span>
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontWeight: 400,
                textTransform: "lowercase",
                color: "rgb(192, 133, 82)",
                paddingLeft: "0.08em",
                borderBottom: "2px solid rgb(192, 133, 82)",
                paddingBottom: "2px",
              }}
            >
              ignore
            </span>
          </span>
        </h1>

        {/* Centered Editorial Sub-Headline */}
        <p
          className="hero-reveal hero-subheadline max-w-2xl mt-10 font-normal leading-relaxed text-muted-slate"
          style={{
            fontFamily: "var(--font-basic)",
            fontSize: "clamp(15px, 1.8vw, 19px)",
          }}
        >
          Salem's premier done-for-you personal branding ecosystem. We architect high-retention cinematic identities that drive authority, compound organic reach, and cement commercial legacy.
        </p>

        {/* Side-by-Side Centered Magnetic Buttons */}
        <div className="hero-reveal flex flex-wrap justify-center gap-6 mt-12 w-full">
          {/* CTA Book Call */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.3 }}
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector("#contact");
              if (el && (window as any).lenis) {
                (window as any).lenis.scrollTo(el, { offset: -80, duration: 1.5 });
              } else if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              paddingLeft: "26px",
              paddingRight: "26px",
              paddingTop: "14px",
              paddingBottom: "14px",
              borderRadius: "9999px",
              backgroundColor: "rgb(75, 46, 43)",
              color: "rgb(255, 248, 240)",
              fontFamily: "var(--font-tasa)",
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "0.2em",
              textDecoration: "none",
              cursor: "pointer",
              boxShadow: "0 8px 30px rgba(75, 46, 43, 0.15)",
              willChange: "transform",
            }}
            data-cursor="grow"
          >
            INITIATE SCALING PROTOCOL
            <span style={{ fontSize: "12px" }}>↗</span>
          </motion.a>

          {/* CTA Explore Process */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.3 }}
            href="#protocol"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector("#protocol");
              if (el && (window as any).lenis) {
                (window as any).lenis.scrollTo(el, { offset: -80, duration: 1.5 });
              } else if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              paddingLeft: "26px",
              paddingRight: "26px",
              paddingTop: "14px",
              paddingBottom: "14px",
              borderRadius: "9999px",
              border: "1.5px solid rgb(75, 46, 43)",
              backgroundColor: "transparent",
              color: "rgb(75, 46, 43)",
              fontFamily: "var(--font-tasa)",
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "0.2em",
              textDecoration: "none",
              cursor: "pointer",
              willChange: "transform",
            }}
            data-cursor="grow"
          >
            EXPLORE THE PROTOCOL
          </motion.a>
        </div>
      </div>

      {/* Bottom bar removed */}

      {/* ── Bottom Infinite Marquee Ticker ── */}
      <div
        className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-b border-secondary-sage py-2 bg-dark-charcoal"
        style={{ zIndex: 10, userSelect: "none" }}
      >
        <div
          className="flex whitespace-nowrap scroll-marquee"
          style={{
            display: "flex",
            width: "max-content",
            animation: "marquee 22s linear infinite",
          }}
        >
          {Array(4)
            .fill("DONE-FOR-YOU · PERSONAL BRANDING · SALEM INDIA · 100K GUARANTEE · ")
            .map((text, idx) => (
              <span
                key={idx}
                style={{
                  fontFamily: "var(--font-tasa)",
                  fontWeight: 900,
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  color: "rgb(255, 248, 240)",
                  marginRight: "24px",
                }}
              >
                {text}
              </span>
            ))}
        </div>
      </div>

      {/* Inject marquee animation style directly */}
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
    </section>
  );
}
