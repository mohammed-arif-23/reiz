"use client";

import { useEffect, useRef } from "react";
import { TrendingUp, Zap, Eye } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface MetricData {
  index: number;
  num: string;
  unit: string;
  label: string;
  sub: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
  imageUrl: string;
  countTo: number;
}

const METRICS: MetricData[] = [
  {
    index: 0,
    num: "10",
    unit: "M+",
    label: "Revenue Generated",
    sub: "Across 70+ clients. Real money. Not reach.",
    tag: "ASSET_GROWTH",
    icon: TrendingUp,
    imageUrl: "https://picsum.photos/seed/metric-revenue/480/560",
    countTo: 10,
  },
  {
    index: 1,
    num: "50",
    unit: "M+",
    label: "Followers Gained",
    sub: "Targeted humans. Not bots. Not vanity.",
    tag: "FOLLOWER_ENGINE",
    icon: Zap,
    imageUrl: "https://picsum.photos/seed/metric-followers/480/560",
    countTo: 50,
  },
  {
    index: 2,
    num: "500",
    unit: "M+",
    label: "Organic Views",
    sub: "Equivalent to ₹50Cr in paid ad spend. We did it free.",
    tag: "IMPRESSION_CORE",
    icon: Eye,
    imageUrl: "https://picsum.photos/seed/metric-views/480/560",
    countTo: 500,
  },
];

function MetricCard({ metric }: { metric: MetricData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const Icon = metric.icon;

  // Count up animation
  useGSAP(
    () => {
      if (!numberRef.current) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: metric.countTo,
        duration: 2.4,
        ease: "power4.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.textContent = Math.floor(obj.val).toString();
          }
        },
      });
    },
    { scope: cardRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !innerRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(innerRef.current, {
      rotateY: px * 14,
      rotateX: -py * 14,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (!innerRef.current) return;
    gsap.to(innerRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: metric.index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group cursor-default"
      style={{ perspective: "1200px" }}
    >
      <div
        ref={innerRef}
        className="relative rounded-[28px] overflow-hidden will-change-transform"
        style={{ transformStyle: "preserve-3d", height: "520px" }}
      >
        {/* Photography layer */}
        <img
          src={metric.imageUrl}
          alt={metric.label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          draggable={false}
        />

        {/* Dark overlay — always present */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgb(75, 46, 43) 40%, rgba(75, 46, 43, 0.3) 100%)" }}
        />

        {/* Grain texture */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id={`grain-metric-${metric.index}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain-metric-${metric.index})`} />
        </svg>

        {/* Top tag */}
        <div
          className="absolute top-6 left-6 right-6 flex items-center justify-between"
          style={{ transform: "translateZ(30px)" }}
        >
          <span
            style={{
              fontFamily: "var(--font-tasa)",
              fontSize: "9px",
              letterSpacing: "0.2em",
              color: "rgb(192, 133, 82)",
              fontWeight: 700,
            }}
          >
            {metric.tag}
          </span>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ border: "1px solid rgba(140, 90, 60, 0.3)", background: "rgba(255, 248, 240, 0.08)" }}
          >
            <Icon className="w-3.5 h-3.5 text-accent-clay" />
          </div>
        </div>

        {/* Bottom content block */}
        <div
          className="absolute bottom-0 left-0 right-0 p-7 flex flex-col gap-3"
          style={{ transform: "translateZ(60px)" }}
        >
          {/* Number */}
          <div
            className="flex items-baseline gap-1 leading-none"
            style={{ fontFamily: "var(--font-tasa)", fontWeight: 900 }}
          >
            <span
              ref={numberRef}
              style={{ fontSize: "clamp(4rem, 8vw, 6rem)", color: "rgb(255, 248, 240)", lineHeight: 1, letterSpacing: "-0.03em" }}
            >
              0
            </span>
            <span style={{ fontSize: "2.5rem", color: "rgb(192, 133, 82)", fontWeight: 700 }}>{metric.unit}</span>
          </div>

          {/* Label */}
          <p
            style={{
              fontFamily: "var(--font-tasa)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "rgb(255, 248, 240)",
              textTransform: "uppercase",
            }}
          >
            {metric.label}
          </p>

          {/* Sub text */}
          <p style={{ fontFamily: "var(--font-basic)", fontSize: "13px", color: "rgb(140, 90, 60)", lineHeight: 1.5 }}>
            {metric.sub}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function PerformanceMetrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!headRef.current) return;
      const words = headRef.current.querySelectorAll(".metric-word");
      gsap.fromTo(
        words,
        { opacity: 0, y: 60, skewY: 4 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 1.0,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: {
            trigger: headRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="metrics"
      className="relative py-28 px-6 md:px-12"
      style={{ background: "rgb(255, 248, 240)", borderTop: "1px solid rgba(140, 90, 60, 0.25)" }}
    >
      {/* Grain */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
        style={{ zIndex: 0 }}
      >
        <filter id="grain-metrics-section">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-metrics-section)" />
      </svg>

      <div className="max-w-7xl mx-auto relative" style={{ zIndex: 1 }}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="overflow-hidden">
            <h2
              ref={headRef}
              style={{
                fontFamily: "var(--font-tasa)",
                fontWeight: 900,
                fontSize: "clamp(3rem, 7vw, 5.5rem)",
                lineHeight: 0.9,
                letterSpacing: "-0.03em",
                color: "rgb(75, 46, 43)",
              }}
            >
              <span className="metric-word inline-block">NUMBERS</span>
              <br />
              <span className="metric-word inline-block" style={{ color: "rgb(140, 90, 60)" }}>
                DON'T
              </span>{" "}
              <span className="metric-word inline-block">LIE.</span>
            </h2>
          </div>

          <div style={{ maxWidth: "340px" }}>
            <p
              style={{
                fontFamily: "var(--font-basic)",
                fontSize: "15px",
                color: "rgb(140, 90, 60)",
                lineHeight: 1.7,
              }}
            >
              Three metrics. Seventy clients. No vanity plays. Every number on these cards represents a real human whose brand we transformed from invisible to category-defining.
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {METRICS.map((m) => (
            <MetricCard key={m.index} metric={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
