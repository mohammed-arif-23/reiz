"use client";

import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const scrollRef = useRef({ velocity: 0, lastScrollY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class definition
    class Particle {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      angle: number;
      speed: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        // Float velocities
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.02 + 0.01;
        // Color choice between accent-clay (#C08552) and muted-slate (#8C5A3C)
        this.color = Math.random() > 0.5 ? "rgba(192, 133, 82, 0.4)" : "rgba(140, 90, 60, 0.35)";
      }

      update(mouseX: number, mouseY: number, scrollVel: number) {
        // Base organic morphing (slow float using sine/cosine loops)
        this.angle += this.speed;
        const driftX = Math.cos(this.angle) * 0.15;
        const driftY = Math.sin(this.angle) * 0.15;

        // Apply velocities and scroll feedback (scroll speeds up drift)
        const scrollFactor = 1 + Math.abs(scrollVel) * 0.1;
        this.x += (this.vx + driftX) * scrollFactor;
        this.y += (this.vy + driftY) * scrollFactor;

        // Re-wrap bounds
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Mouse displacement logic (displacement field)
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 180; // displacement radius

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist; // 0 (far) to 1 (near)
          // Push particles away
          const angle = Math.atan2(dy, dx);
          const pushX = Math.cos(angle) * force * 3;
          const pushY = Math.sin(angle) * force * 3;
          
          this.x += pushX;
          this.y += pushY;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
      }
    }

    // Initialize particles based on screen size
    const particles: Particle[] = [];
    const count = Math.min(100, Math.floor((width * height) / 15000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(Math.random() * width, Math.random() * height));
    }

    // Mouse movement listener
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    // Scroll speed calculator
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - scrollRef.current.lastScrollY;
      scrollRef.current.velocity = diff;
      scrollRef.current.lastScrollY = currentScrollY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll);

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Damp scroll velocity back to 0
      scrollRef.current.velocity *= 0.95;

      // Inertia on mouse coordinates
      const mouse = mouseRef.current;
      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.1;
        mouse.y += (mouse.targetY - mouse.y) * 0.1;
      } else {
        // drift mouse target off-screen
        mouse.x = -1000;
        mouse.y = -1000;
      }

      // Update and draw particles
      particles.forEach((p) => {
        p.update(mouse.x, mouse.y, scrollRef.current.velocity);
        p.draw(ctx);
      });

      // Draw delicate connecting lines between close particles
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (120 - dist) / 120 * 0.15;
            ctx.strokeStyle = `rgba(140, 90, 60, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none bg-primary-bg"
    />
  );
}
