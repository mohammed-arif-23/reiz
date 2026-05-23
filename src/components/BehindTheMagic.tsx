"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ProgressiveBlur from "./ProgressiveBlur";

const btsImages = [
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=900", // Directing
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=900", // Glass
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=900", // Studio Light
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=900", // Coaching
  "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=900", // Audio
  "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=900", // Telemetry
  "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=900", // Camera lens
  "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=900", // Studio edit
  "https://images.unsplash.com/photo-1550989506-c87dcd3eebde?q=80&w=900", // Audio mixer
  "https://images.unsplash.com/photo-1503437313881-503a91226402?q=80&w=900", // Lighting rig
  "https://images.unsplash.com/photo-1626014264478-f71f654b9d03?q=80&w=900", // Setup
  "https://images.unsplash.com/photo-1579168128521-2f3b9e43685f?q=80&w=900", // Color grading
];

const SafeImage = ({ src }: { src: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full">
      {/* Shimmer loading skeleton */}
      {!isLoaded && (
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-[rgba(75,46,43,0.08)] via-[rgba(192,133,82,0.12)] to-[rgba(75,46,43,0.08)] flex items-center justify-center animate-pulse"
          style={{
            backgroundSize: "200% 200%",
          }}
        >
          {/* Subtle spinning aperture ring to represent lens loading */}
          <div className="w-8 h-8 rounded-full border border-dashed border-[rgba(192,133,82,0.45)] animate-spin opacity-50" style={{ animationDuration: "7s" }} />
        </div>
      )}
      
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${src}`}
        alt="BTS Studio Layout"
        onLoad={() => setIsLoaded(true)}
        className="pointer-events-none object-cover w-full h-full transition-opacity duration-700 ease-out"
        style={{
          opacity: isLoaded ? 1 : 0,
        }}
      />
    </div>
  );
};

type ColumnProps = {
  images: string[];
  y: MotionValue<number>;
  className?: string;
};

const Column = ({ images, y, className = "" }: ColumnProps) => {
  return (
    <motion.div
      className={`relative flex w-full sm:w-1/2 md:w-1/3 lg:w-1/4 min-w-[220px] flex-col gap-[2vw] ${className}`}
      style={{ y }}
    >
      {images.map((src, i) => (
        <div key={i} className="relative w-full aspect-[3/4] overflow-hidden rounded-[20px] shadow-xl border border-[rgba(192,133,82,0.15)] bg-[rgba(140,90,60,0.03)]">
          <SafeImage src={src} />
          {/* Soft vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(75,46,43,0.25)] to-transparent pointer-events-none z-[2]"></div>
        </div>
      ))}
    </motion.div>
  );
};

export default function BehindTheMagic() {
  const gallery = useRef<HTMLDivElement>(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height } = dimension;
  // Unique speed transforms per column for aggressive parallax
  const y = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3.0]);

  useEffect(() => {
    // We strictly use the global Lenis already initialized in SmoothScroll.tsx
    // to prevent jitter, duplicate loop registrations, or scroll hijacking.
    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", resize);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="bts" className="w-full bg-[#FFF8F0] relative overflow-hidden flex flex-col pt-32">
      {/* ── Header Area ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pb-16">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <span className="block w-8 h-[1px] bg-[#C08552] opacity-70" />
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#C08552] uppercase m-0">
              // BEHIND THE LENS
            </p>
          </div>

          <div className="flex items-end justify-between flex-wrap gap-6">
            <h2 className="font-tasa font-black text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.04em] text-[#4B2E2B] m-0 uppercase">
              THE STUDIO
              <br />
              <span style={{ color: "transparent", WebkitTextStroke: "1.5px #C08552" }}>
                IN ACTION.
              </span>
            </h2>

            <div className="max-w-[340px] flex flex-col gap-4 pb-2">
              <p className="font-basic text-[14px] leading-[1.8] text-[#8C5A3C] m-0">
                Every frame you see here is a deliberate act of brand engineering. Six sessions. One obsession.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(192,133,82,0.3)] w-fit bg-[rgba(192,133,82,0.05)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C08552] shrink-0" />
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#8C5A3C] uppercase">
                  UNFILTERED ARCHIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Parallax Gallery Area ── */}
      <div className="relative w-full">
        <ProgressiveBlur position="top" backgroundColor="rgb(255, 248, 240)" height="15vh" zIndex={20} />
        
        <div
          ref={gallery}
          className="relative box-border flex h-[175vh] gap-[2vw] overflow-hidden bg-[#FFF8F0] px-[2vw] py-0"
        >
          {/* Column 1 (Visible all) */}
          <Column 
            images={[btsImages[0], btsImages[1], btsImages[2]]} 
            y={y} 
            className="top-[-45%]" 
          />
          {/* Column 2 (Visible all) */}
          <Column 
            images={[btsImages[3], btsImages[4], btsImages[5]]} 
            y={y2} 
            className="top-[-95%]" 
          />
          {/* Column 3 (Hidden on mobile to save layout squish, visible tablet+) */}
          <Column 
            images={[btsImages[6], btsImages[7], btsImages[8]]} 
            y={y3} 
            className="top-[-45%] hidden md:flex" 
          />
          {/* Column 4 (Hidden on tablet/mobile, visible desktop+) */}
          <Column 
            images={[btsImages[9], btsImages[10], btsImages[11]]} 
            y={y4} 
            className="top-[-75%] hidden lg:flex" 
          />
        </div>

        <ProgressiveBlur position="bottom" backgroundColor="rgb(255, 248, 240)" height="25vh" zIndex={20} />
      </div>

      {/* ── Bottom CTA ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pb-32 pt-8">
        <div className="flex items-center justify-between flex-wrap gap-5 pt-10 border-t border-[rgba(192,133,82,0.2)]">
          <p className="font-serif italic text-[clamp(1.1rem,2vw,1.5rem)] text-[#8C5A3C] m-0 leading-[1.4]">
            &ldquo;The camera sees what authority looks like.&rdquo;
          </p>
          <a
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
            className="inline-flex items-center gap-[10px] px-[28px] py-[14px] rounded-full border-[1.5px] border-[#4B2E2B] bg-transparent text-[#4B2E2B] font-tasa font-extrabold text-[11px] tracking-[0.15em] uppercase no-underline transition-colors duration-300 hover:bg-[#4B2E2B] hover:text-[#FFF8F0]"
          >
            BOOK YOUR SESSION →
          </a>
        </div>
      </div>
    </section>
  );
}
