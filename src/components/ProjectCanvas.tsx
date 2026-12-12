import { useEffect, useRef } from 'react';
import { CanvasSceneId, ThemeMode } from '../types/portfolio';

interface ProjectCanvasProps {
  sceneId: CanvasSceneId;
  theme: ThemeMode;
  accelerated?: boolean;
  paused?: boolean;
  /** When 0, 1, or 2, freezes at a distinct curated Styleframe composition */
  styleframe?: 0 | 1 | 2 | null;
  className?: string;
}

const STYLEFRAME_TIMES: Record<0 | 1 | 2, number> = {
  0: 2.35,
  1: 8.6,
  2: 15.1,
};

export function ProjectCanvas({
  sceneId,
  theme,
  accelerated = false,
  paused = false,
  styleframe = null,
  className = '',
}: ProjectCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speedRef = useRef(1);
  const acceleratedRef = useRef(accelerated);
  const pausedRef = useRef(paused);
  const timeRef = useRef(sceneId.length * 1.3);

  useEffect(() => {
    acceleratedRef.current = accelerated;
  }, [accelerated]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastNow = performance.now();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const isDark = theme === 'dark';

    const drawSonicIdentity = (w: number, h: number, t: number, sf: 0 | 1 | 2 | null) => {
      const bg = isDark ? '#08080F' : '#ECE7DC';
      const ink = isDark ? '#F5F3EE' : '#121214';
      const accent = isDark ? '#67E8F9' : '#FF4D29';
      const secondary = isDark ? '#A78BFA' : '#1E1E24';
      const grid = isDark ? 'rgba(245,243,238,0.06)' : 'rgba(18,18,20,0.07)';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Architectural radial glow
      const cx = w * (sf === 1 ? 0.38 : sf === 2 ? 0.62 : 0.5);
      const cy = h * 0.5;
      const minD = Math.min(w, h);

      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, minD * 0.65);
      g.addColorStop(0, isDark ? 'rgba(103,232,249,0.16)' : 'rgba(255,77,41,0.14)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Subtle concentric rings + harmonic wave modulation
      const ringCount = 9;
      for (let i = 1; i <= ringCount; i++) {
        const baseR = (minD * 0.44 * i) / ringCount;
        const pulse = Math.sin(t * 2.1 - i * 0.55) * (minD * 0.015);
        const r = Math.max(6, baseR + pulse);

        ctx.beginPath();
        const pts = 72;
        for (let p = 0; p <= pts; p++) {
          const a = (p / pts) * Math.PI * 2;
          const harm =
            Math.sin(a * (sf === 2 ? 6 : 4) + t * 1.6 + i * 0.4) * (i * 1.15) +
            Math.cos(a * 3 - t * 1.1) * (i * 0.6);
          const rr = r + harm * (sf === 0 ? 0.35 : 0.85);
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr;
          if (p === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = i === 4 ? accent : i % 3 === 0 ? secondary : grid;
        ctx.lineWidth = i === 4 ? 1.9 : i % 3 === 0 ? 1.2 : 1;
        ctx.stroke();
      }

      // Vertical sonic equalizer cadence along equator
      const bars = 28;
      const span = w * 0.68;
      const startX = (w - span) * 0.5;
      for (let b = 0; b < bars; b++) {
        const u = b / (bars - 1);
        const env = Math.sin(u * Math.PI);
        const bh = (0.06 + Math.abs(Math.sin(t * 2.4 + b * 0.42)) * 0.32) * minD * env;
        const bx = startX + u * span;
        ctx.fillStyle = b % 7 === 0 ? accent : ink;
        ctx.globalAlpha = b % 7 === 0 ? 0.95 : 0.35;
        ctx.fillRect(bx - 1.5, cy - bh * 0.5, 3, bh);
      }
      ctx.globalAlpha = 1;
    };

    const drawSpatial3D = (w: number, h: number, t: number, sf: 0 | 1 | 2 | null) => {
      const bg = isDark ? '#08080F' : '#E7E2D8';
      const ink = isDark ? '#F5F3EE' : '#121214';
      const accent = isDark ? '#A78BFA' : '#FF4D29';
      const lime = isDark ? '#67E8F9' : '#121214';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const minD = Math.min(w, h);

      // Perspective floor horizon lines
      ctx.strokeStyle = isDark ? 'rgba(245,243,238,0.06)' : 'rgba(18,18,20,0.08)';
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * (w * 0.08), cy + minD * 0.08);
        ctx.lineTo(cx + i * (w * 0.22), h);
        ctx.stroke();
      }

      // Rotating 3D nested octahedron + orbital rings
      const rotY = t * 0.72 + (sf ?? 0) * 0.9;
      const rotX = 0.52 + Math.sin(t * 0.48) * 0.28;
      const scale = minD * 0.29;

      const verts: [number, number, number][] = [
        [0, 1.25, 0],
        [0, -1.25, 0],
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0.7, 0.7, 0.7],
        [-0.7, 0.7, -0.7],
        [0.7, -0.7, -0.7],
        [-0.7, -0.7, 0.7],
      ];

      const edges: [number, number][] = [
        [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 2], [1, 3], [1, 4], [1, 5],
        [2, 4], [4, 3], [3, 5], [5, 2],
        [0, 6], [6, 2], [6, 4],
        [1, 8], [8, 2], [8, 5],
        [0, 7], [7, 3], [7, 5],
        [1, 9], [9, 3], [9, 4],
      ];

      const proj = verts.map(([x, y, z]) => {
        const y1 = y * Math.cos(rotX) - z * Math.sin(rotX);
        const z1 = y * Math.sin(rotX) + z * Math.cos(rotX);
        const x2 = x * Math.cos(rotY) + z1 * Math.sin(rotY);
        const z2 = -x * Math.sin(rotY) + z1 * Math.cos(rotY);
        const persp = 3.2 / (3.2 + z2);
        return { x: cx + x2 * scale * persp, y: cy + y1 * scale * persp, z: z2 };
      });

      // Back glow halo
      const halo = ctx.createRadialGradient(cx, cy, minD * 0.03, cx, cy, minD * 0.42);
      halo.addColorStop(0, isDark ? 'rgba(139,92,246,0.28)' : 'rgba(255,77,41,0.20)');
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Draw edges
      edges.forEach(([a, b], idx) => {
        const p1 = proj[a];
        const p2 = proj[b];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = idx < 12 ? ink : accent;
        ctx.globalAlpha = idx < 12 ? 0.8 : 0.55;
        ctx.lineWidth = idx < 12 ? 1.5 : 1.1;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      // Highlight vertices
      proj.slice(0, 6).forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx < 2 ? 4 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = idx < 2 ? lime : ink;
        ctx.fill();
      });

      // Satellite orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35 + Math.sin(t * 0.4) * 0.12);
      ctx.scale(1, 0.34);
      ctx.beginPath();
      ctx.arc(0, 0, minD * 0.39, 0, Math.PI * 2);
      ctx.strokeStyle = lime;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    };

    const drawFestivalTitles = (w: number, h: number, t: number, sf: 0 | 1 | 2 | null) => {
      const bg = isDark ? '#07070D' : '#171618'; // Editorial film darkroom look in both themes with warm paper trim
      const stripeBase = isDark ? '#F5F3EE' : '#F7F5F0';
      const accent = isDark ? '#67E8F9' : '#FF4D29';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle cinematic slit-scan vertical ribbons
      const cols = 18;
      const colW = w / cols;
      for (let i = 0; i < cols; i++) {
        const wave = Math.sin(t * 1.45 + i * 0.52 + (sf ?? 0) * 1.4);
        const hFrac = 0.24 + (wave * 0.5 + 0.5) * 0.58;
        const barH = h * hFrac;
        const y = (h - barH) * 0.5 + Math.cos(t * 0.9 + i * 0.3) * 14;

        ctx.fillStyle = i % 5 === 0 ? accent : stripeBase;
        ctx.globalAlpha = i % 5 === 0 ? 0.85 : 0.08 + (wave * 0.5 + 0.5) * 0.16;
        ctx.fillRect(i * colW + 3, y, colW - 6, barH);
      }
      ctx.globalAlpha = 1;

      // Sweeping cinema projector light beam
      const sweepX = ((Math.sin(t * 0.65) * 0.5 + 0.5) * 0.7 + 0.15) * w;
      const beam = ctx.createLinearGradient(sweepX - 90, 0, sweepX + 90, 0);
      beam.addColorStop(0, 'transparent');
      beam.addColorStop(0.5, isDark ? 'rgba(103,232,249,0.22)' : 'rgba(255,77,41,0.26)');
      beam.addColorStop(1, 'transparent');
      ctx.fillStyle = beam;
      ctx.fillRect(0, 0, w, h);

      // 2.39:1 Anamorphic film gate framing + registration ticks
      const padX = w * 0.09;
      const padY = h * 0.16;
      ctx.strokeStyle = 'rgba(245,243,238,0.34)';
      ctx.lineWidth = 1;
      ctx.strokeRect(padX, padY, w - padX * 2, h - padY * 2);

      // Kinetic typographic block silhouettes (editorial title rhythm)
      const blockY = h * 0.5;
      const slide = Math.sin(t * 1.2) * (w * 0.06);
      ctx.fillStyle = stripeBase;
      ctx.fillRect(w * 0.22 + slide, blockY - 18, w * 0.36, 9);
      ctx.fillStyle = accent;
      ctx.fillRect(w * 0.38 - slide * 0.7, blockY + 4, w * 0.28, 9);

      // Film gate side sprocket indicators
      ctx.fillStyle = 'rgba(245,243,238,0.26)';
      for (let s = 0; s < 5; s++) {
        const sy = padY + 14 + s * ((h - padY * 2 - 28) / 4);
        ctx.fillRect(padX - 10, sy - 3, 5, 6);
        ctx.fillRect(w - padX + 5, sy - 3, 5, 6);
      }
    };

    const drawUiMicro = (w: number, h: number, t: number, sf: 0 | 1 | 2 | null) => {
      const bg = isDark ? '#0A0A12' : '#EFECE4';
      const cardBg = isDark ? '#141422' : '#FAF8F4';
      const border = isDark ? 'rgba(245,243,238,0.14)' : 'rgba(18,18,20,0.14)';
      const ink = isDark ? '#F5F3EE' : '#121214';
      const accent = isDark ? '#67E8F9' : '#FF4D29';
      const violet = isDark ? '#A78BFA' : '#121214';

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle dot matrix canvas
      ctx.fillStyle = isDark ? 'rgba(245,243,238,0.08)' : 'rgba(18,18,20,0.09)';
      const gap = 24;
      for (let x = gap; x < w; x += gap) {
        for (let y = gap; y < h; y += gap) {
          ctx.fillRect(x, y, 1.4, 1.4);
        }
      }

      const cx = w * 0.5;
      const cy = h * 0.5;
      const minD = Math.min(w, h);

      // Interactive spring-physics card deck (3 layered floating UI modules)
      const spring = Math.sin(t * 1.9 + (sf ?? 0) * 1.2);
      const springEase = Math.sign(spring) * Math.pow(Math.abs(spring), 0.72);

      for (let layer = 2; layer >= 0; layer--) {
        const cw = minD * (0.62 - layer * 0.06);
        const ch = minD * (0.36 - layer * 0.03);
        const ox = springEase * (layer - 1) * (minD * 0.14);
        const oy = (layer - 1) * (minD * 0.09) + Math.cos(t * 1.4 + layer) * 6;

        ctx.save();
        ctx.translate(cx + ox, cy + oy);
        ctx.rotate(springEase * (layer - 1) * 0.04);

        // Rounded rect
        const rad = 12;
        ctx.beginPath();
        ctx.roundRect(-cw * 0.5, -ch * 0.5, cw, ch, rad);
        ctx.fillStyle = cardBg;
        ctx.fill();
        ctx.strokeStyle = layer === 0 ? accent : border;
        ctx.lineWidth = layer === 0 ? 1.6 : 1;
        ctx.stroke();

        // Inside front card: animated toggle + morphing curve + progress indicator
        if (layer === 0) {
          const toggleProgress = (Math.sin(t * 2.2) * 0.5 + 0.5);
          const tx = -cw * 0.34;
          const ty = -ch * 0.22;
          ctx.beginPath();
          ctx.roundRect(tx, ty, 38, 18, 9);
          ctx.fillStyle = toggleProgress > 0.5 ? accent : border;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(tx + 9 + toggleProgress * 20, ty + 9, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = toggleProgress > 0.5 ? (isDark ? '#09090B' : '#FFFFFF') : ink;
          ctx.fill();

          // Live easing waveform inside card
          ctx.beginPath();
          const gx0 = -cw * 0.34;
          const gx1 = cw * 0.34;
          const gy = ch * 0.16;
          for (let i = 0; i <= 32; i++) {
            const u = i / 32;
            const px = gx0 + u * (gx1 - gx0);
            const py = gy - Math.sin(u * Math.PI * 2 + t * 2.8) * (ch * 0.14) * Math.sin(u * Math.PI);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = violet;
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          // Minimal schematic line accents on back cards
          ctx.fillStyle = border;
          ctx.fillRect(-cw * 0.34, -ch * 0.15, cw * 0.42, 5);
          ctx.fillRect(-cw * 0.34, 0, cw * 0.26, 5);
        }
        ctx.restore();
      }
    };

    const draw = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      const targetSpeed = acceleratedRef.current ? 2.4 : 1.0;
      speedRef.current += (targetSpeed - speedRef.current) * 0.1;

      if (styleframe === null && !pausedRef.current && !prefersReduced) {
        timeRef.current += dt * speedRef.current;
      }

      const t = styleframe !== null ? STYLEFRAME_TIMES[styleframe] : timeRef.current;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      if (sceneId === 'sonic-identity') drawSonicIdentity(w, h, t, styleframe);
      else if (sceneId === 'spatial-3d') drawSpatial3D(w, h, t, styleframe);
      else if (sceneId === 'festival-titles') drawFestivalTitles(w, h, t, styleframe);
      else drawUiMicro(w, h, t, styleframe);

      if (styleframe === null) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [sceneId, theme, styleframe]);

  return <canvas ref={canvasRef} className={`block w-full h-full ${className}`} />;
}
