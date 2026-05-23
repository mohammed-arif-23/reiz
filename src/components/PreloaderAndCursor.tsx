"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function PreloaderAndCursor() {
  const [done, setDone] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLSpanElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  const innerCursorRef = useRef<HTMLDivElement>(null);
  const outerCursorRef = useRef<HTMLDivElement>(null);
  const outerTextRef = useRef<HTMLSpanElement>(null);
  const mousePos = useRef({ x: -200, y: -200 });

  // ── Touch detection ──────────────────────────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined") return;
    const check = () =>
      setIsTouch(window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ── Hide native cursor ───────────────────────────────────────────────────
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.cursor = isTouch ? "" : "none";
    return () => {
      document.body.style.cursor = "";
    };
  }, [isTouch]);

  // ── Preloader Geometric & Counter Sequence ─────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as any;
    if (win.lenis) win.lenis.stop();

    const logo = logoRef.current;
    if (!logo) return;

    const paths = logo.querySelectorAll("path");

    // Initialize stroke array and offset to hide paths initially
    paths.forEach((path) => {
      const len = (path as SVGPathElement).getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    });

    gsap.set(taglineRef.current, { opacity: 0, y: 15 });
    gsap.set(decorRef.current, { opacity: 0 });
    gsap.set(progressLineRef.current, { scaleX: 0, transformOrigin: "left" });

    const tl = gsap.timeline({
      onComplete: () => {
        if (win.lenis) win.lenis.start();
      },
    });

    // 1. Trace the geometric paths drawing in a beautiful, technical stagger motion
    tl.to(paths, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: "power2.inOut",
      stagger: 0.1,
    });

    // Fade in tagline & bottom decor strip
    tl.to(
      taglineRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      },
      "-=0.8"
    );

    tl.to(
      decorRef.current,
      {
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
      },
      "-=0.8"
    );

    // Counter ticking up smoothly from 0 to 100 in sync
    const counterObj = { val: 0 };
    tl.to(
      counterObj,
      {
        val: 100,
        duration: 3.5,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.floor(counterObj.val)
              .toString()
              .padStart(2, "0");
          }
          if (progressLineRef.current) {
            gsap.set(progressLineRef.current, { scaleX: counterObj.val / 100 });
          }
        },
      },
      0.1
    );

    // Final wait before elegant horizontal slide transition
    tl.to({}, { duration: 0.35 });

    // Smooth fade out of preloader elements
    tl.to(
      [
        logoRef.current,
        taglineRef.current,
        ".preloader-line-container",
        decorRef.current,
      ],
      {
        opacity: 0,
        duration: 0.45,
        ease: "power3.in",
      }
    );

    // Horizontal wipe reveals the masterpiece underneath
    tl.to(wrapRef.current, {
      clipPath: "inset(0 100% 0 0)",
      duration: 0.85,
      ease: "power4.inOut",
      onComplete: () => setDone(true),
    }, "-=0.15");

    return () => {
      tl.kill();
    };
  }, []);

  // ── Cursor Tracking & Micro-Interactions ─────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined" || isTouch) return;

    gsap.set(innerCursorRef.current, { xPercent: -50, yPercent: -50 });
    gsap.set(outerCursorRef.current, { xPercent: -50, yPercent: -50 });

    const xi = gsap.quickTo(innerCursorRef.current, "x", { duration: 0.05, ease: "none" });
    const yi = gsap.quickTo(innerCursorRef.current, "y", { duration: 0.05, ease: "none" });
    const xo = gsap.quickTo(outerCursorRef.current, "x", { duration: 0.4, ease: "power3.out" });
    const yo = gsap.quickTo(outerCursorRef.current, "y", { duration: 0.4, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
    };
    const tick = () => {
      xi(mousePos.current.x);
      yi(mousePos.current.y);
      xo(mousePos.current.x);
      yo(mousePos.current.y);
    };

    window.addEventListener("mousemove", onMove);
    gsap.ticker.add(tick);

    const SEL = "a, button, [data-cursor], img";

    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest(SEL);
      if (!t) return;
      const type = t.getAttribute("data-cursor");
      const tag = t.tagName;

      if (tag === "BUTTON" || type === "grow") {
        gsap.to(innerCursorRef.current, { scale: 0, duration: 0.18, ease: "power2.out" });
        gsap.to(outerCursorRef.current, {
          width: 44,
          height: 44,
          backgroundColor: "rgb(192, 133, 82)",
          borderColor: "rgb(192, 133, 82)",
          duration: 0.26,
          ease: "power3.out",
          overwrite: "auto",
        });
        if (outerTextRef.current) {
          outerTextRef.current.textContent = "GROW";
          outerTextRef.current.style.color = "rgb(75, 46, 43)";
          gsap.to(outerTextRef.current, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
        }
      } else if (type === "drag" || tag === "IMG") {
        gsap.to(innerCursorRef.current, { scale: 0, duration: 0.18, ease: "power2.out" });
        gsap.to(outerCursorRef.current, {
          width: 60,
          height: 60,
          backgroundColor: "rgb(75, 46, 43)",
          borderColor: "rgb(75, 46, 43)",
          duration: 0.26,
          ease: "power3.out",
          overwrite: "auto",
        });
        if (outerTextRef.current) {
          outerTextRef.current.textContent = "DRAG";
          outerTextRef.current.style.color = "rgb(255, 248, 240)";
          gsap.to(outerTextRef.current, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
        }
      } else if (tag === "A") {
        gsap.to(innerCursorRef.current, { scale: 0.5, duration: 0.18, ease: "power2.out" });
        gsap.to(outerCursorRef.current, {
          width: 52,
          height: 52,
          backgroundColor: "transparent",
          borderColor: "rgb(192, 133, 82)",
          duration: 0.26,
          ease: "power3.out",
          overwrite: "auto",
        });
        if (outerTextRef.current) {
          outerTextRef.current.textContent = "VIEW";
          outerTextRef.current.style.color = "rgb(192, 133, 82)";
          gsap.to(outerTextRef.current, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
        }
      }
    };

    const onOut = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest(SEL);
      if (!t) return;
      const rel = e.relatedTarget as HTMLElement | null;
      if (rel && rel.closest(SEL) === t) return;
      gsap.to(innerCursorRef.current, { scale: 1, duration: 0.22, ease: "power2.out" });
      gsap.to(outerCursorRef.current, {
        width: 48,
        height: 48,
        backgroundColor: "transparent",
        borderColor: "rgb(75, 46, 43)",
        duration: 0.32,
        ease: "power3.out",
        overwrite: "auto",
      });
      if (outerTextRef.current) {
        gsap.to(outerTextRef.current, { opacity: 0, scale: 0.8, duration: 0.18, ease: "power2.in" });
      }
    };

    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      gsap.ticker.remove(tick);
    };
  }, [isTouch]);

  return (
    <>
      {!done && (
        <div
          ref={wrapRef}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999999,
            backgroundColor: "rgb(75, 46, 43)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            clipPath: "inset(0 0% 0 0)",
            userSelect: "none",
            willChange: "clip-path",
          }}
        >
          {/* Film Grain */}
          <svg
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              zIndex: 1,
              opacity: 0.07,
              pointerEvents: "none",
            }}
          >
            <filter id="pl-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.68"
                numOctaves="4"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#pl-grain)" />
          </svg>

          {/* Bronze accent ambient background glow */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-10%",
              bottom: "10%",
              width: 600,
              height: 600,
              borderRadius: "50%",
              backgroundColor: "rgb(192, 133, 82)",
              opacity: 0.06,
              filter: "blur(130px)",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />

          {/* Slate ambient background glow */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "-5%",
              top: "5%",
              width: 450,
              height: 450,
              borderRadius: "50%",
              backgroundColor: "rgb(140, 90, 60)",
              opacity: 0.07,
              filter: "blur(110px)",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />

          {/* Minimalist Geometric logo SVG container */}
          <div
            style={{
              width: "100%",
              maxWidth: "420px",
              height: "160px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              zIndex: 5,
            }}
          >
            <svg
              ref={logoRef}
              className="geometric-logo"
              viewBox="0 0 420 160"
              style={{
                width: "100%",
                height: "100%",
                overflow: "visible",
              }}
            >
              {/* Letter R */}
              <path
                d="M 90,45 L 90,115"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
              <path
                d="M 90,45 C 120,45 130,55 130,68 C 130,80 120,90 90,90"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
              <path
                d="M 112,87 L 130,115"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />

              {/* Letter E */}
              <path
                d="M 170,45 L 170,115"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
              <path
                d="M 170,45 L 205,45"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
              <path
                d="M 170,80 L 198,80"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
              <path
                d="M 170,115 L 205,115"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />

              {/* Letter I */}
              <path
                d="M 250,45 L 250,115"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />

              {/* Letter Z */}
              <path
                d="M 300,45 L 335,45"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
              <path
                d="M 335,45 L 300,115"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
              <path
                d="M 300,115 L 335,115"
                fill="none"
                stroke="rgb(255, 248, 240)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0px 2px 8px rgba(255,248,240,0.2))",
                }}
              />
            </svg>
          </div>

          {/* Tagline */}
          <span
            ref={taglineRef}
            style={{
              position: "relative",
              zIndex: 5,
              fontFamily: "var(--font-basic)",
              fontSize: "clamp(10px, 1.5vw, 12px)",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "rgb(140, 90, 60)",
              marginTop: "16px",
              willChange: "transform, opacity",
            }}
          >
            Personal Authority Engine
          </span>

          {/* Minimalist loader bar strip */}
          <div
            className="preloader-line-container"
            style={{
              position: "relative",
              zIndex: 5,
              marginTop: "24px",
              width: "clamp(120px, 20vw, 240px)",
              height: "1px",
              backgroundColor: "rgba(140, 90, 60, 0.15)",
              overflow: "hidden",
            }}
          >
            <div
              ref={progressLineRef}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgb(192, 133, 82)",
                willChange: "transform",
              }}
            />
          </div>

          {/* Bottom layout strip */}
          <div
            ref={decorRef}
            style={{
              position: "absolute",
              bottom: "clamp(24px, 4vh, 48px)",
              left: 0,
              right: 0,
              zIndex: 5,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "0 clamp(24px, 5vw, 56px)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: "var(--font-tasa)",
                  fontSize: "9px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "rgb(140, 90, 60)",
                }}
              >
                REIZ MEDIA CORP
              </span>
              <span
                style={{
                  fontFamily: "var(--font-tasa)",
                  fontSize: "9px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "rgb(140, 90, 60)",
                  opacity: 0.4,
                }}
              >
                SALEM × INDIA
              </span>
            </div>

            {/* Smooth numeric ticker */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
              <span
                ref={counterRef}
                style={{
                  fontFamily: "var(--font-basic)",
                  fontVariantNumeric: "tabular-nums",
                  fontSize: "clamp(2rem, 5vw, 3.8rem)",
                  color: "rgb(255, 248, 240)",
                  fontWeight: 200,
                  lineHeight: 1,
                  letterSpacing: "0.02em",
                }}
              >
                00
              </span>
              <span
                style={{
                  fontFamily: "var(--font-tasa)",
                  fontSize: "9px",
                  color: "rgb(140, 90, 60)",
                  letterSpacing: "0.15em",
                }}
              >
                %
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ── Desktop dual-ring custom follower ── */}
      {!isTouch && (
        <>
          <div
            ref={innerCursorRef}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "rgb(75, 46, 43)",
              pointerEvents: "none",
              zIndex: 999999,
              willChange: "transform",
            }}
          />
          <div
            ref={outerCursorRef}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: 48,
              height: 48,
              borderRadius: "50%",
              border: "1.5px solid rgb(75, 46, 43)",
              backgroundColor: "transparent",
              pointerEvents: "none",
              zIndex: 999998,
              willChange: "transform",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              ref={outerTextRef}
              style={{
                fontFamily: "var(--font-tasa)",
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textAlign: "center",
                opacity: 0,
                transform: "scale(0.8)",
                color: "rgb(75, 46, 43)",
                userSelect: "none",
                willChange: "opacity, transform",
              }}
            />
          </div>
        </>
      )}
    </>
  );
}
