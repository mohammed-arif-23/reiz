"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollProps {
  children: React.ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Reset default scroll position on fresh load/refresh
    window.scrollTo(0, 0);

    // Initialize Lenis with elite deceleration curve
    const lenisInstance = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutQuart
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.8,
    });

    // Expose globally for preloader/other components to stop/start scrolling
    (window as any).lenis = lenisInstance;

    // Synchronize GSAP's ScrollTrigger updates with Lenis scroll events
    lenisInstance.on("scroll", () => {
      ScrollTrigger.update();
    });

    // Feed Lenis updates into GSAP ticker for 120fps synchronized rendering
    const updateGsap = (time: number) => {
      lenisInstance.raf(time * 1000);
    };
    gsap.ticker.add(updateGsap);
    gsap.ticker.lagSmoothing(0);

    // Trigger an initial refresh of ScrollTrigger positions
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      gsap.ticker.remove(updateGsap);
      lenisInstance.destroy();
      if ((window as any).lenis === lenisInstance) {
        (window as any).lenis = undefined;
      }
    };
  }, []);

  return <>{children}</>;
}
