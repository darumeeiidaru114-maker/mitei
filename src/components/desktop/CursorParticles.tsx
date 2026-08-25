"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#6a2dff", "#ff6a00", "#ffffff", "#fcd200"];
const PIXEL_SIZE = 4;
const GRAVITY = 0.02;
const MAX_PARTICLES = 60;
const SPAWN_INTERVAL_MS = 80;

/** Small pixel-art heart, as filled-cell offsets on a 5x5 grid. */
const HEART_CELLS: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [3, 0],
  [0, 1],
  [1, 1],
  [2, 1],
  [3, 1],
  [4, 1],
  [0, 2],
  [1, 2],
  [2, 2],
  [3, 2],
  [4, 2],
  [1, 3],
  [2, 3],
  [3, 3],
  [2, 4],
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  maxLife: number;
}

/** Purple/orange/white/yellow pixel hearts that fall away from the cursor as it moves. */
export function CursorParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle[] = [];
    let lastSpawn = 0;
    let animationFrame = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    function spawn(x: number, y: number) {
      if (particles.length >= MAX_PARTICLES) return;
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: Math.random() * -0.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 0,
        maxLife: 160 + Math.random() * 100,
      });
    }

    function handlePointerMove(e: PointerEvent) {
      const now = performance.now();
      if (now - lastSpawn < SPAWN_INTERVAL_MS) return;
      lastSpawn = now;
      spawn(e.clientX, e.clientY);
    }
    window.addEventListener("pointermove", handlePointerMove);

    function tick() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += GRAVITY;
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        const t = p.life / p.maxLife;
        if (t >= 1 || p.y > canvas.height + 20) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - t;
        ctx.fillStyle = p.color;
        const originX = Math.round(p.x);
        const originY = Math.round(p.y);
        for (const [dx, dy] of HEART_CELLS) {
          ctx.fillRect(originX + dx * PIXEL_SIZE, originY + dy * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE);
        }
      }
      ctx.globalAlpha = 1;
      animationFrame = requestAnimationFrame(tick);
    }
    animationFrame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998]"
    />
  );
}
