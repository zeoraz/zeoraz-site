"use client";

import React, { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  driftSpeed: number;
  driftAmp: number;
  opacity: number;
  isBlueTint: boolean;
}

/**
 * Lightweight full-viewport canvas snowfall overlay.
 * Respects `prefers-reduced-motion` and never intercepts pointer events.
 */
export const SnowfallOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const createFlake = (randomY: boolean): Snowflake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      radius: 1.5 + Math.random() * 2.6,
      speedY: 0.55 + Math.random() * 1.15,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.015,
      driftAmp: 0.35 + Math.random() * 0.65,
      opacity: 0.45 + Math.random() * 0.45,
      isBlueTint: Math.random() > 0.45,
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const flakeCount = width < 640 ? 32 : 58;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => createFlake(true));

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.driftPhase += flake.driftSpeed;
        flake.x += Math.sin(flake.driftPhase) * flake.driftAmp;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        // Blend soft icy blue and crisp white so flakes remain visible on light and dark sections
        ctx.fillStyle = flake.isBlueTint
          ? `rgba(147, 197, 253, ${flake.opacity * 0.78})`
          : `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.shadowColor = "rgba(37, 99, 235, 0.22)";
        ctx.shadowBlur = 4;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    animationFrameId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-45 pointer-events-none select-none"
    />
  );
};
