"use client";

import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
const rand = (min: number, max: number) => min + Math.random() * (max - min);

type Mote = {
  x: number;
  y: number;
  /** 0 is far away, 1 is close: sets size and speed. */
  depth: number;
  phase: number;
  leaf: boolean;
  /** Push from the pointer, fading out. */
  px: number;
  py: number;
};

/**
 * What moves in the air above the field: pollen, leaves and birds by day,
 * fireflies and a shooting star by night. Everything moves away from the pointer.
 */
export function FieldLife({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -999, y: -999 };
    let w = 0;
    let h = 0;
    let motes: Mote[] = [];
    let frame = 0;
    let last = 0;
    let flock = { x: -200, y: 0, wait: 1.5 };
    let star = { x: 0, y: 0, age: 9, wait: 3 };

    /** Between the text and the tree line, which sits lower on phones. */
    const birdHeight = () => h * (w < 640 ? rand(0.57, 0.6) : rand(0.49, 0.53));
    const isNight = () => {
      const { theme, gate } = document.documentElement.dataset;
      return theme === "dark" || gate !== undefined;
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio, 2);
      const first = !w;
      w = box.width;
      h = box.height;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(110, Math.max(45, w / 12)));
      if (first || motes.length !== count) {
        motes = Array.from({ length: count }, (_, i) => ({
          x: rand(0, w),
          y: rand(h * 0.3, h),
          depth: Math.random(),
          phase: rand(0, TAU),
          leaf: i % 5 === 0,
          px: 0,
          py: 0,
        }));
      }
      if (still) draw(0, 0);
    };

    const drawFirefly = (m: Mote, t: number) => {
      const glow = 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.7 + m.phase * 3));
      const r = 1.3 + m.depth * 1.9;
      c.fillStyle = "#e6f56f";
      c.globalAlpha = glow * 0.13;
      c.beginPath();
      c.arc(m.x, m.y, r * 5.5, 0, TAU);
      c.fill();
      c.globalAlpha = glow * 0.25;
      c.beginPath();
      c.arc(m.x, m.y, r * 2.6, 0, TAU);
      c.fill();
      c.globalAlpha = glow;
      c.beginPath();
      c.arc(m.x, m.y, r, 0, TAU);
      c.fill();
    };

    const drawLeaf = (m: Mote, t: number) => {
      const size = 5 + m.depth * 7;
      c.save();
      c.translate(m.x, m.y);
      c.rotate(t * 0.8 + m.phase);
      // Squashing one axis makes it look like it is tumbling.
      c.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(t * 1.3 + m.phase)));
      c.globalAlpha = 0.9;
      c.fillStyle = m.phase > Math.PI ? "#7fb23a" : "#e0912f";
      c.beginPath();
      c.moveTo(-size, 0);
      c.quadraticCurveTo(0, -size * 0.75, size, 0);
      c.quadraticCurveTo(0, size * 0.75, -size, 0);
      c.fill();
      c.restore();
    };

    const drawPollen = (m: Mote) => {
      c.globalAlpha = 0.55 + m.depth * 0.4;
      c.fillStyle = m.phase > Math.PI ? "#ffffff" : "#f0a92e";
      c.beginPath();
      c.arc(m.x, m.y, 1.2 + m.depth * 2.2, 0, TAU);
      c.fill();
    };

    const drawBirds = (t: number) => {
      c.globalAlpha = 0.75;
      c.strokeStyle = "#0e3f2c";
      c.lineWidth = 2;
      c.lineCap = "round";
      for (let i = 0; i < 7; i++) {
        const side = i % 2 ? 1 : -1;
        const back = Math.ceil(i / 2);
        const x = flock.x - back * 24;
        const y = flock.y + side * back * 11 + Math.sin(t * 1.1 + i) * 3;
        const lift = Math.sin(t * 7 + i * 0.9) * 5;
        c.beginPath();
        c.moveTo(x - 9, y - lift);
        c.quadraticCurveTo(x - 4, y - 3, x, y);
        c.quadraticCurveTo(x + 4, y - 3, x + 9, y - lift);
        c.stroke();
      }
    };

    const draw = (t: number, dt: number) => {
      const night = isNight();
      c.clearRect(0, 0, w, h);

      for (const m of motes) {
        const dx = m.x - pointer.x;
        const dy = m.y - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 120) {
          const push = (1 - dist / 120) * 700 * dt;
          m.px += (dx / dist) * push;
          m.py += (dy / dist) * push;
        }
        m.px *= 0.95;
        m.py *= 0.95;

        // Day: carried by the wind. Night: each firefly wanders on its own.
        const pace = 0.4 + m.depth;
        const vx = night
          ? Math.sin(t * 0.7 + m.phase * 5) * 30 * pace
          : (26 + Math.sin(t * 0.5 + m.phase) * 14) * pace * (m.leaf ? 1.7 : 1);
        const vy = night
          ? Math.cos(t * 0.9 + m.phase * 7) * 22 * pace
          : Math.sin(t * 0.9 + m.phase) * 16 * pace + (m.leaf ? 9 : -3);
        m.x += (vx + m.px) * dt;
        m.y += (vy + m.py) * dt;
        if (m.x > w + 20) m.x = -20;
        if (m.x < -20) m.x = w + 20;
        if (m.y > h + 20) m.y = h * 0.3;
        if (m.y < h * 0.3 - 20) m.y = h;

        if (night) drawFirefly(m, t);
        else if (m.leaf) drawLeaf(m, t);
        else drawPollen(m);
      }

      if (still) return;
      if (!night) {
        if (flock.wait > 0) flock.wait -= dt;
        else {
          flock.x += (46 + w * 0.03) * dt;
          drawBirds(t);
          if (flock.x > w + 120) flock = { x: -60, y: birdHeight(), wait: rand(3, 7) };
        }
        if (!flock.y) flock.y = birdHeight();
      } else if (star.wait > 0) {
        star.wait -= dt;
        if (star.wait <= 0) star = { x: rand(w * 0.3, w), y: rand(h * 0.08, h * 0.25), age: 0, wait: 0 };
      } else {
        star.age += dt;
        const x = star.x - star.age * 620;
        const y = star.y + star.age * 210;
        const tail = c.createLinearGradient(x, y, x + 130, y - 44);
        tail.addColorStop(0, "#fffbe6");
        tail.addColorStop(1, "#fffbe600");
        c.globalAlpha = Math.max(0, 1 - star.age / 0.9);
        c.strokeStyle = tail;
        c.lineWidth = 2.5;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 130, y - 44);
        c.stroke();
        if (star.age > 0.9) star.wait = rand(4, 9);
      }
    };

    const tick = (now: number) => {
      // After a pause, carry on from where it stopped instead of jumping.
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(now / 1000, dt);
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };

    const size = new ResizeObserver(resize);
    size.observe(canvas);
    // Nothing runs once the hero is scrolled away.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    seen.observe(canvas);
    const theme = new MutationObserver(() => still && draw(0, 0));
    theme.observe(document.documentElement, { attributeFilter: ["data-theme", "data-gate"] });
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      theme.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
