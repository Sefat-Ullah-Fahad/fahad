"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const STREAK_COLORS = ["#86AAF9", "#5227FF", "#A6C8FF", "#FF9FFC"];
const STREAK_COUNT = 16;

export default function LightfallGSAP({ className = "" }) {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const streaksRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.offsetWidth;
    let height = container.offsetHeight;

    const ctx = gsap.context(() => {
      // ---- Falling streaks ----
      streaksRef.current.forEach((streak, i) => {
        if (!streak) return;

        const length = gsap.utils.random(90, 240);

        gsap.set(streak, {
          x: gsap.utils.random(0, width),
          y: -length,
          height: length,
          opacity: 0,
        });

        // পড়ে যাওয়ার loop
        gsap.to(streak, {
          y: () => height + length,
          duration: gsap.utils.random(3.5, 7),
          repeat: -1,
          delay: gsap.utils.random(0, 4),
          ease: "none",
          onRepeat: () => {
            gsap.set(streak, { x: gsap.utils.random(0, width) });
          },
        });

        // twinkle (brightness flicker)
        gsap.to(streak, {
          opacity: gsap.utils.random(0.35, 1),
          duration: gsap.utils.random(1, 2.4),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // ---- Cursor-follow glow ----
      if (glowRef.current) {
        const xTo = gsap.quickTo(glowRef.current, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(glowRef.current, "y", { duration: 0.6, ease: "power3" });

        const handleMove = (e) => {
          const rect = container.getBoundingClientRect();
          xTo(e.clientX - rect.left);
          yTo(e.clientY - rect.top);
        };

        container.addEventListener("mousemove", handleMove);

        const handleResize = () => {
          width = container.offsetWidth;
          height = container.offsetHeight;
        };
        window.addEventListener("resize", handleResize);

        return () => {
          container.removeEventListener("mousemove", handleMove);
          window.removeEventListener("resize", handleResize);
        };
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* cursor glow */}
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(82,39,255,0.35) 0%, transparent 70%)",
        }}
      />

      {/* falling streaks */}
      {Array.from({ length: STREAK_COUNT }).map((_, i) => {
        const color = STREAK_COLORS[i % STREAK_COLORS.length];
        return (
          <div
            key={i}
            ref={(el) => (streaksRef.current[i] = el)}
            className="absolute left-0 top-0 w-[2px] rounded-full"
            style={{
              background: `linear-gradient(to bottom, transparent, ${color}, transparent)`,
              boxShadow: `0 0 8px 2px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
}