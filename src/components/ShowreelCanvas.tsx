import { useEffect, useRef } from 'react';
import { ThemeMode } from '../types/portfolio';

interface ShowreelCanvasProps {
  theme: ThemeMode;
  forceDarkStage?: boolean;
  isPlaying?: boolean;
  externalTimeSec?: number;
  chapterIndex?: 0 | 1 | 2 | 3;
  interactiveHover?: boolean;
  onTimecodeTick?: (tc: string) => void;
  className?: string;
}

export function formatTimecode(totalSeconds: number, fps = 24): string {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = Math.floor(safe % 60);
  const frames = Math.floor((safe - Math.floor(safe)) * fps) % fps;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

export function ShowreelCanvas({
  theme,
  forceDarkStage = false,
  isPlaying = true,
  externalTimeSec,
  chapterIndex = 0,
  interactiveHover = true,
  onTimecodeTick,
  className = '',
}: ShowreelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const internalTimeRef = useRef(14 + 22 / 24); // Starts at 00:00:14:22
  const lastTcEmitRef = useRef('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastFrameTime = performance.now();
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

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactiveHover) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerRef.current.targetX = Math.max(-1, Math.min(1, nx));
      pointerRef.current.targetY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointerRef.current.targetX = 0;
      pointerRef.current.targetY = 0;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    const drawGridAndRegistration = (
      w: number,
      h: number,
      gridColor: string,
      markColor: string
    ) => {
      const cols = Math.max(6, Math.round(w / 96));
      const rows = Math.max(4, Math.round(h / 96));
      const stepX = w / cols;
      const stepY = h / rows;

      ctx.save();
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i < cols; i++) {
        const x = Math.round(i * stepX) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let j = 1; j < rows; j++) {
        const y = Math.round(j * stepY) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Broadcast registration crosshairs at key intersections
      ctx.strokeStyle = markColor;
      ctx.lineWidth = 1;
      const crossSize = 5;
      for (let i = 1; i < cols; i += 2) {
        for (let j = 1; j < rows; j += 2) {
          const cx = Math.round(i * stepX) + 0.5;
          const cy = Math.round(j * stepY) + 0.5;
          ctx.beginPath();
          ctx.moveTo(cx - crossSize, cy);
          ctx.lineTo(cx + crossSize, cy);
          ctx.moveTo(cx, cy - crossSize);
          ctx.lineTo(cx, cy + crossSize);
          ctx.stroke();
        }
      }

      // Corner film-safe brackets
      const pad = 22;
      const len = 14;
      ctx.strokeStyle = markColor;
      ctx.lineWidth = 1.2;
      const corners = [
        [pad, pad, 1, 1],
        [w - pad, pad, -1, 1],
        [pad, h - pad, 1, -1],
        [w - pad, h - pad, -1, -1],
      ];
      for (const [x, y, dx, dy] of corners) {
        ctx.beginPath();
        ctx.moveTo(x + dx * len, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + dy * len);
        ctx.stroke();
      }
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      if (externalTimeSec !== undefined) {
        internalTimeRef.current = externalTimeSec;
      } else if (isPlaying && !prefersReduced) {
        internalTimeRef.current += dt;
      }

      const t = internalTimeRef.current;

      // Smooth pointer parallax
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.07;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.07;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w * 0.5 + px * 18;
      const cy = h * 0.5 + py * 14;
      const minDim = Math.min(w, h);

      const isDark = forceDarkStage || theme === 'dark';

      // Palette strictly aligned with Dual Theme Constitution
      const bg = isDark ? '#0B0B0F' : '#EAE5DA';
      const gridColor = isDark ? 'rgba(245, 243, 238, 0.055)' : 'rgba(18, 18, 20, 0.065)';
      const markColor = isDark ? 'rgba(245, 243, 238, 0.20)' : 'rgba(18, 18, 20, 0.24)';
      const primaryStroke = isDark ? '#F5F3EE' : '#121214';
      const accent1 = isDark ? '#E6FF4B' : '#FF4D29';
      const accent2 = isDark ? '#8B5CF6' : '#121214';
      const accent3 = isDark ? '#38BDF8' : '#D97706';

      // Clear & subtle atmospheric backdrop
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle radial depth light (restrained, no gaudy neon blast)
      const radGrad = ctx.createRadialGradient(
        cx - minDim * 0.14,
        cy - minDim * 0.12,
        minDim * 0.02,
        cx,
        cy,
        minDim * 0.85
      );
      if (isDark) {
        radGrad.addColorStop(0, 'rgba(139, 92, 246, 0.14)');
        radGrad.addColorStop(0.48, 'rgba(230, 255, 75, 0.04)');
        radGrad.addColorStop(1, 'rgba(9, 9, 11, 0)');
      } else {
        radGrad.addColorStop(0, 'rgba(255, 77, 41, 0.12)');
        radGrad.addColorStop(0.5, 'rgba(217, 119, 6, 0.05)');
        radGrad.addColorStop(1, 'rgba(234, 229, 218, 0)');
      }
      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, w, h);

      drawGridAndRegistration(w, h, gridColor, markColor);

      // --- LAYER 1: Iridescent Ribbon Waves ---
      ctx.save();
      const ribbonCount = chapterIndex === 2 ? 7 : 5;
      for (let r = 0; r < ribbonCount; r++) {
        const progress = r / Math.max(1, ribbonCount - 1);
        const grad = ctx.createLinearGradient(0, cy - minDim * 0.35, w, cy + minDim * 0.35);
        if (isDark) {
          grad.addColorStop(0, 'rgba(139, 92, 246, 0.0)');
          grad.addColorStop(0.28, r % 2 === 0 ? 'rgba(139, 92, 246, 0.55)' : 'rgba(56, 189, 248, 0.42)');
          grad.addColorStop(0.55, 'rgba(230, 255, 75, 0.78)');
          grad.addColorStop(0.8, 'rgba(245, 243, 238, 0.45)');
          grad.addColorStop(1, 'rgba(230, 255, 75, 0.0)');
        } else {
          grad.addColorStop(0, 'rgba(18, 18, 20, 0.0)');
          grad.addColorStop(0.28, r % 2 === 0 ? 'rgba(255, 77, 41, 0.65)' : 'rgba(18, 18, 20, 0.48)');
          grad.addColorStop(0.58, 'rgba(217, 119, 6, 0.60)');
          grad.addColorStop(0.82, 'rgba(18, 18, 20, 0.55)');
          grad.addColorStop(1, 'rgba(255, 77, 41, 0.0)');
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2 + (1 - Math.abs(progress - 0.5) * 2) * 1.4;
        ctx.beginPath();

        const steps = 64;
        const amp = minDim * (0.14 + progress * 0.09);
        const freq = 0.0085 + progress * 0.0028;
        const speed = 1.15 + r * 0.14;
        const yOffset = (progress - 0.5) * minDim * 0.22;

        for (let s = 0; s <= steps; s++) {
          const sx = (s / steps) * w;
          const edgeFade = Math.sin((s / steps) * Math.PI);
          const wave =
            Math.sin(sx * freq + t * speed + r * 0.65) * amp * 0.62 +
            Math.cos(sx * freq * 1.8 - t * speed * 0.72 + px * 2.2) * amp * 0.34;
          const sy = cy + yOffset + wave * edgeFade;
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // --- LAYER 2: Chapter-specific Kinetic Focal Sculpture ---
      ctx.save();
      ctx.translate(cx, cy);

      if (chapterIndex === 0) {
        // Chapter 0 (Hero Default): Kinetic Orbital Rings & Precision Dial
        const ringCount = 4;
        for (let i = 0; i < ringCount; i++) {
          const radius = minDim * (0.15 + i * 0.075);
          const tilt = 0.38 + Math.sin(t * 0.55 + i * 0.9) * 0.22;
          const angle = t * (0.28 + i * 0.11) * (i % 2 === 0 ? 1 : -1) + px * 0.35;

          ctx.save();
          ctx.rotate(angle);
          ctx.scale(1, tilt);

          ctx.beginPath();
          ctx.arc(0, 0, radius, 0, Math.PI * 2);
          ctx.strokeStyle =
            i === 1
              ? accent1
              : i === 2
              ? accent2
              : isDark
              ? 'rgba(245, 243, 238, 0.32)'
              : 'rgba(18, 18, 20, 0.32)';
          ctx.lineWidth = i === 1 ? 1.8 : 1.1;
          if (i === 3) ctx.setLineDash([4, 8]);
          ctx.stroke();
          ctx.setLineDash([]);

          // Orbiting kinetic node on each ring
          const nodeAngle = t * (1.1 + i * 0.35) + i * 1.7;
          const nx = Math.cos(nodeAngle) * radius;
          const ny = Math.sin(nodeAngle) * radius;
          ctx.beginPath();
          ctx.arc(nx, ny, i === 1 ? 4.2 : 3, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? primaryStroke : accent1;
          ctx.fill();
          ctx.restore();
        }

        // Outer precision degree ticks
        const outerR = minDim * 0.385;
        ctx.save();
        ctx.rotate(t * 0.06);
        for (let k = 0; k < 48; k++) {
          const a = (k / 48) * Math.PI * 2;
          const isMajor = k % 6 === 0;
          const r1 = outerR;
          const r2 = outerR + (isMajor ? 10 : 4);
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
          ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
          ctx.strokeStyle = isMajor ? accent1 : markColor;
          ctx.lineWidth = isMajor ? 1.4 : 0.9;
          ctx.stroke();
        }
        ctx.restore();

        // Morphing central geometric prism
        ctx.save();
        ctx.rotate(-t * 0.35);
        const s = minDim * 0.095;
        ctx.strokeStyle = primaryStroke;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-s * 0.5, -s * 0.5, s, s);
        ctx.rotate(Math.PI / 4 + Math.sin(t * 0.9) * 0.25);
        ctx.strokeStyle = accent1;
        ctx.strokeRect(-s * 0.5, -s * 0.5, s, s);
        ctx.restore();
      } else if (chapterIndex === 1) {
        // Chapter 1: 3D Projected Wireframe Torus Sculpture
        const R = minDim * 0.22;
        const r = minDim * 0.09;
        const rotX = t * 0.65 + py * 0.5;
        const rotY = t * 0.48 + px * 0.6;
        const segU = 26;
        const segV = 12;

        const project = (u: number, v: number) => {
          const x0 = (R + r * Math.cos(v)) * Math.cos(u);
          const y0 = (R + r * Math.cos(v)) * Math.sin(u);
          const z0 = r * Math.sin(v);
          const y1 = y0 * Math.cos(rotX) - z0 * Math.sin(rotX);
          const z1 = y0 * Math.sin(rotX) + z0 * Math.cos(rotX);
          const x2 = x0 * Math.cos(rotY) + z1 * Math.sin(rotY);
          const z2 = -x0 * Math.sin(rotY) + z1 * Math.cos(rotY);
          const persp = 440 / (440 + z2);
          return { x: x2 * persp, y: y1 * persp, z: z2 };
        };

        for (let i = 0; i < segU; i++) {
          const u = (i / segU) * Math.PI * 2;
          ctx.beginPath();
          for (let j = 0; j <= segV; j++) {
            const v = (j / segV) * Math.PI * 2;
            const p = project(u, v);
            if (j === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = i % 4 === 0 ? accent1 : isDark ? 'rgba(245,243,238,0.28)' : 'rgba(18,18,20,0.30)';
          ctx.lineWidth = i % 4 === 0 ? 1.6 : 0.9;
          ctx.stroke();
        }
      } else if (chapterIndex === 2) {
        // Chapter 2: Editorial Slit-Scan Bars & Kinetic Film Gate
        const barCount = 16;
        const totalW = minDim * 0.72;
        const barW = totalW / barCount;
        for (let i = 0; i < barCount; i++) {
          const phase = t * 1.8 + i * 0.34;
          const barH = minDim * (0.12 + (Math.sin(phase) * 0.5 + 0.5) * 0.38);
          const x = -totalW * 0.5 + i * barW + barW * 0.15;
          ctx.fillStyle =
            i === Math.floor((t * 4) % barCount)
              ? accent1
              : i % 3 === 0
              ? accent2
              : isDark
              ? 'rgba(245,243,238,0.22)'
              : 'rgba(18,18,20,0.22)';
          ctx.fillRect(x, -barH * 0.5, barW * 0.65, barH);
        }

        // Anamorphic 2.39:1 gate frame
        const gw = minDim * 0.86;
        const gh = gw / 2.39;
        ctx.strokeStyle = primaryStroke;
        ctx.lineWidth = 1.25;
        ctx.strokeRect(-gw * 0.5, -gh * 0.5, gw, gh);
      } else {
        // Chapter 3: Spring-Physics Bezier Easing Curve & Morphing UI Nodes
        const gw = minDim * 0.62;
        const gh = minDim * 0.38;
        ctx.strokeStyle = markColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(-gw * 0.5, -gh * 0.5, gw, gh);

        const cp1x = -gw * 0.5 + gw * (0.25 + Math.sin(t * 1.4) * 0.15);
        const cp1y = gh * 0.5 - gh * (0.85 + Math.cos(t * 1.1) * 0.12);
        const cp2x = -gw * 0.5 + gw * (0.65 + Math.cos(t * 1.2) * 0.14);
        const cp2y = gh * 0.5 - gh * (0.18 + Math.sin(t * 1.5) * 0.12);

        // Control handles
        ctx.strokeStyle = accent3;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(-gw * 0.5, gh * 0.5);
        ctx.lineTo(cp1x, cp1y);
        ctx.moveTo(gw * 0.5, -gh * 0.5);
        ctx.lineTo(cp2x, cp2y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Bezier path
        ctx.strokeStyle = accent1;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-gw * 0.5, gh * 0.5);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, gw * 0.5, -gh * 0.5);
        ctx.stroke();

        // Moving spring tracer dot along curve
        const u = (Math.sin(t * 1.6) * 0.5 + 0.5);
        const inv = 1 - u;
        const bx =
          inv ** 3 * (-gw * 0.5) +
          3 * inv ** 2 * u * cp1x +
          3 * inv * u ** 2 * cp2x +
          u ** 3 * (gw * 0.5);
        const by =
          inv ** 3 * (gh * 0.5) +
          3 * inv ** 2 * u * cp1y +
          3 * inv * u ** 2 * cp2y +
          u ** 3 * (-gh * 0.5);

        ctx.fillStyle = primaryStroke;
        ctx.beginPath();
        ctx.arc(cp1x, cp1y, 4, 0, Math.PI * 2);
        ctx.arc(cp2x, cp2y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = accent1;
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Emit formatted timecode smoothly (avoid unnecessary React re-renders if same frame)
      if (onTimecodeTick) {
        const tc = formatTimecode(t, 24);
        if (tc !== lastTcEmitRef.current) {
          lastTcEmitRef.current = tc;
          onTimecodeTick(tc);
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme, forceDarkStage, isPlaying, externalTimeSec, chapterIndex, interactiveHover, onTimecodeTick]);

  return <canvas ref={canvasRef} className={`block w-full h-full ${className}`} />;
}
