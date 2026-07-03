"use client";

import { useEffect, useRef } from "react";
import Delaunator from "delaunator";

/**
 * Animated node-graph for the MeshMotif corner. Particles drift slowly, are
 * connected by Delaunay edges (kept only under a distance threshold), and are
 * sized by their degree. Particles fade in and out over time. Purely
 * decorative; the brand accent is read once from the `--brand` CSS var.
 *
 * Two cost controls:
 *  - the Delaunay triangulation is throttled (recomputed every RECOMPUTE_MS and
 *    cached between frames — nodes still move every frame);
 *  - on coarse-pointer / low-core devices we build the graph ONCE and only let
 *    particles wander within a small range of a home anchor, so the topology
 *    stays valid and no re-triangulation ever runs in the loop.
 */

// Box coordinate space (matches the Tailwind size / old SVG viewBox).
const FALLBACK_W = 230;
const FALLBACK_H = 170;
const MARGIN = 10; // keep node centres inside the box so nothing clips

// High-power (desktop) tuning — subtle by design.
const TARGET = 14; // particles kept alive
const MAX_POOL = 18; // hard cap including fading in/out
const MAX_SPEED = 7; // px / sec
const JITTER_ACCEL = 6; // px / sec² random wander
const THRESHOLD = 70; // max edge length (px)
const BASE_R = 1.4;
const PER_DEGREE = 0.9;
const MAX_R = 5;
const EDGE_ALPHA = 0.35;
const NODE_ALPHA = 0.9;
const FADE_IN_MS = 900;
const FADE_OUT_MS = 1200;
const LIVE_MIN = 6000;
const LIVE_MAX = 14000;
const SPAWN_EVERY_MS = 1800;
const RECOMPUTE_MS = 180; // Delaunay throttle interval

// Low-power (mobile / low-end) tuning — fixed graph, tiny bounded drift.
const LP_COUNT = 10;
const LP_RANGE = 14; // max px from home anchor
const LP_SPEED = 4;
const LP_JITTER = 5;
const LP_PULL = 20; // steer-back acceleration past LP_RANGE

type ParticleState = "in" | "alive" | "out";

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hx: number; // home anchor (low-power drift)
  hy: number;
  alpha: number;
  state: ParticleState;
  liveMs: number; // remaining "alive" time before fading out
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Brand accent — constant across themes, so read it once.
    const brand =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--brand")
        .trim() || "oklch(0.60 0.19 33)";

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const lowPower =
      window.matchMedia("(pointer: coarse)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 4;

    let W = FALLBACK_W;
    let H = FALLBACK_H;

    // DPR-aware backing store; all drawing stays in CSS-pixel space.
    function configure() {
      if (!canvas || !ctx) return;
      W = canvas.clientWidth || FALLBACK_W;
      H = canvas.clientHeight || FALLBACK_H;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    configure();

    // --- particle pool ---
    let nextId = 0;
    let particles: Particle[] = [];

    function makeParticle(state: ParticleState): Particle {
      const x = MARGIN + Math.random() * (W - 2 * MARGIN);
      const y = MARGIN + Math.random() * (H - 2 * MARGIN);
      const ang = Math.random() * Math.PI * 2;
      const spd = MAX_SPEED * (0.3 + Math.random() * 0.7);
      return {
        id: nextId++,
        x,
        y,
        hx: x,
        hy: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        alpha: state === "alive" ? 1 : 0,
        state,
        liveMs: LIVE_MIN + Math.random() * (LIVE_MAX - LIVE_MIN),
      };
    }

    const initialCount = lowPower ? LP_COUNT : TARGET;
    for (let i = 0; i < initialCount; i++) particles.push(makeParticle("alive"));

    // --- cached topology (edges as id pairs; degree by id) ---
    let edges: [number, number][] = [];
    let degree = new Map<number, number>();
    let lastTri = -Infinity;

    function recomputeTopology(now: number) {
      const visible = particles.filter((p) => p.alpha > 0.02);
      const n = visible.length;
      const nextEdges: [number, number][] = [];
      const nextDegree = new Map<number, number>();
      if (n >= 3) {
        const coords = new Float64Array(n * 2);
        for (let i = 0; i < n; i++) {
          coords[2 * i] = visible[i].x;
          coords[2 * i + 1] = visible[i].y;
        }
        try {
          const tris = new Delaunator(coords).triangles;
          const seen = new Set<number>();
          const thr2 = THRESHOLD * THRESHOLD;
          for (let k = 0; k < tris.length; k += 3) {
            for (let e = 0; e < 3; e++) {
              const a = tris[k + e];
              const b = tris[k + ((e + 1) % 3)];
              const lo = Math.min(a, b);
              const hi = Math.max(a, b);
              const key = lo * n + hi; // unique undirected key (n small)
              if (seen.has(key)) continue;
              seen.add(key);
              const dx = visible[hi].x - visible[lo].x;
              const dy = visible[hi].y - visible[lo].y;
              if (dx * dx + dy * dy <= thr2) {
                const idA = visible[lo].id;
                const idB = visible[hi].id;
                nextEdges.push([idA, idB]);
                nextDegree.set(idA, (nextDegree.get(idA) ?? 0) + 1);
                nextDegree.set(idB, (nextDegree.get(idB) ?? 0) + 1);
              }
            }
          }
        } catch {
          // Degenerate (e.g. collinear) input — leave this frame edge-free.
        }
      }
      edges = nextEdges;
      degree = nextDegree;
      lastTri = now;
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      const byId = new Map(particles.map((p) => [p.id, p]));

      ctx.strokeStyle = brand;
      ctx.lineWidth = 1;
      for (const [ia, ib] of edges) {
        const a = byId.get(ia);
        const b = byId.get(ib);
        if (!a || !b) continue;
        ctx.globalAlpha = EDGE_ALPHA * Math.min(a.alpha, b.alpha);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      ctx.fillStyle = brand;
      for (const p of particles) {
        const r = Math.min(BASE_R + PER_DEGREE * (degree.get(p.id) ?? 0), MAX_R);
        ctx.globalAlpha = NODE_ALPHA * p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // --- high-power step: drift + lifecycle + throttled retriangulation ---
    let spawnAccum = 0;
    let spawnInterval = SPAWN_EVERY_MS;

    function stepHigh(dt: number, now: number) {
      spawnAccum += dt * 1000;
      if (spawnAccum >= spawnInterval) {
        spawnAccum = 0;
        spawnInterval = SPAWN_EVERY_MS * (0.6 + Math.random() * 0.8);
        const alive = particles.filter((p) => p.state !== "out").length;
        if (alive < TARGET && particles.length < MAX_POOL) {
          particles.push(makeParticle("in"));
        }
      }

      for (const p of particles) {
        if (p.state === "in") {
          p.alpha += (dt * 1000) / FADE_IN_MS;
          if (p.alpha >= 1) {
            p.alpha = 1;
            p.state = "alive";
          }
        } else if (p.state === "alive") {
          p.liveMs -= dt * 1000;
          if (p.liveMs <= 0) p.state = "out";
        } else {
          p.alpha -= (dt * 1000) / FADE_OUT_MS;
        }

        p.vx += (Math.random() - 0.5) * JITTER_ACCEL * dt;
        p.vy += (Math.random() - 0.5) * JITTER_ACCEL * dt;
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > MAX_SPEED) {
          p.vx = (p.vx / sp) * MAX_SPEED;
          p.vy = (p.vy / sp) * MAX_SPEED;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < MARGIN) {
          p.x = MARGIN;
          p.vx = Math.abs(p.vx);
        } else if (p.x > W - MARGIN) {
          p.x = W - MARGIN;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < MARGIN) {
          p.y = MARGIN;
          p.vy = Math.abs(p.vy);
        } else if (p.y > H - MARGIN) {
          p.y = H - MARGIN;
          p.vy = -Math.abs(p.vy);
        }
      }

      particles = particles.filter(
        (p) => !(p.state === "out" && p.alpha <= 0),
      );

      if (now - lastTri >= RECOMPUTE_MS) recomputeTopology(now);
    }

    // --- low-power step: fixed graph, bounded drift around home ---
    function stepLow(dt: number) {
      for (const p of particles) {
        p.vx += (Math.random() - 0.5) * LP_JITTER * dt;
        p.vy += (Math.random() - 0.5) * LP_JITTER * dt;
        const dxh = p.x - p.hx;
        const dyh = p.y - p.hy;
        const dist = Math.hypot(dxh, dyh);
        if (dist > LP_RANGE) {
          p.vx -= (dxh / dist) * LP_PULL * dt;
          p.vy -= (dyh / dist) * LP_PULL * dt;
        }
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > LP_SPEED) {
          p.vx = (p.vx / sp) * LP_SPEED;
          p.vy = (p.vy / sp) * LP_SPEED;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }

    // Fixed graph is built once for both the low-power and reduced-motion paths.
    if (lowPower || reduced) recomputeTopology(0);

    // Reduced motion: draw a single static frame, no animation loop.
    if (reduced) {
      draw();
      return;
    }

    let raf = 0;
    let last = 0;
    function frame(now: number) {
      const dt = last === 0 ? 0.016 : Math.min((now - last) / 1000, 0.05);
      last = now;
      if (lowPower) stepLow(dt);
      else stepHigh(dt, now);
      draw();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => configure());
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute top-6 right-4.5 h-42.5 w-57.5 opacity-85"
    />
  );
}
