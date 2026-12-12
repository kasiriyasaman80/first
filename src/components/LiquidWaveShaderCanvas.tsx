import { useEffect, useRef, useState } from 'react';

interface LiquidWaveShaderCanvasProps {
  className?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// GPU fragment shader creating continuous iridescent liquid-glass ribbons
// that bend and emit ripples dynamically around the live pointer position.
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_velocity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

    float dist = length(p - m);
    float velBoost = clamp(u_velocity, 0.0, 1.4);

    // Outward liquid ripple and gentle swirl pulled by the cursor
    float ripple = sin(dist * 17.0 - u_time * 4.4) * exp(-dist * 3.1) * (0.045 + velBoost * 0.07);
    vec2 dir = normalize(p - m + vec2(0.0001));
    vec2 warped = p + dir * ripple;

    float t = u_time * 0.24;

    // Multi-pass domain warping for fluid liquid-glass ribbons
    vec2 q = vec2(
      fbm(warped * 1.65 + vec2(t * 0.9, -t * 0.55)),
      fbm(warped * 1.65 + vec2(-t * 0.6, t * 0.8) + vec2(3.1, 1.7))
    );

    vec2 r = vec2(
      fbm(warped * 2.1 + 2.3 * q + vec2(t * 0.5, 4.2)),
      fbm(warped * 2.1 + 2.3 * q + vec2(-t * 0.4, 2.8))
    );

    float f = fbm(warped * 1.9 + 2.6 * r);

    // Sharp specular ridge lines to mimic refracting liquid glass folds
    float ridge1 = 1.0 - abs(sin((warped.x * 2.4 + r.x * 3.2 - t * 0.7) * 2.2));
    ridge1 = pow(clamp(ridge1, 0.0, 1.0), 6.0);

    float ridge2 = 1.0 - abs(sin((warped.y * 2.1 + q.y * 3.5 + t * 0.55) * 2.5));
    ridge2 = pow(clamp(ridge2, 0.0, 1.0), 8.0);

    // Deep obsidian ground + indigo, violet, cyan & pearlescent highlights
    vec3 obsidian = vec3(0.024, 0.024, 0.039);
    vec3 indigo = vec3(0.24, 0.22, 0.72);
    vec3 violet = vec3(0.56, 0.34, 0.94);
    vec3 cyan = vec3(0.22, 0.84, 0.96);
    vec3 pearl = vec3(0.92, 0.95, 1.0);

    vec3 col = obsidian;
    col = mix(col, indigo, smoothstep(0.25, 0.78, f) * 0.65);
    col = mix(col, violet, smoothstep(0.45, 0.92, length(q) * 0.75) * 0.62);
    col = mix(col, cyan, smoothstep(0.35, 0.95, r.x) * 0.45);

    // Iridescent specular folds
    col += mix(violet, cyan, uv.x) * ridge1 * 0.58;
    col += mix(cyan, pearl, 0.5) * ridge2 * 0.42;

    // Luminous cursor aura on the fluid surface
    float cursorGlow = smoothstep(0.52, 0.0, dist) * (0.20 + velBoost * 0.16);
    col += mix(cyan, violet, 0.45) * cursorGlow;

    // Gentle RTL vignette: richer waves on the left, darker readable scrim behind right-side Persian text
    float rtlMask = smoothstep(0.95, 0.05, uv.x);
    col *= mix(0.42, 1.05, rtlMask);

    // Smooth bottom fade into #06060A page canvas
    float bottomFade = smoothstep(0.0, 0.24, uv.y);
    col = mix(obsidian, col, bottomFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LiquidWaveShaderCanvas({
  className = '',
}: LiquidWaveShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const vShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vShader || !fShader) {
      setFallbackMode(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackMode(true);
      return;
    }

    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackMode(true);
      return;
    }

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const velLoc = gl.getUniformLocation(program, 'u_velocity');

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    let targetX = 0.28;
    let targetY = 0.45;
    let currentX = 0.28;
    let currentY = 0.45;
    let velocity = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
      const dx = nx - targetX;
      const dy = ny - targetY;
      velocity = Math.min(1.4, velocity + Math.hypot(dx, dy) * 7.5);
      targetX = nx;
      targetY = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    visibilityObserver.observe(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      if (isVisible) {
        currentX += (targetX - currentX) * 0.075;
        currentY += (targetY - currentY) * 0.075;
        velocity *= 0.93;

        const elapsed = (now - startTime) * 0.001;
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, elapsed);
        gl.uniform2f(mouseLoc, currentX, currentY);
        gl.uniform1f(velLoc, velocity);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      gl.deleteBuffer(posBuffer);
      gl.deleteShader(vShader);
      gl.deleteShader(fShader);
      gl.deleteProgram(program);
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={`${import.meta.env.BASE_URL}images/hero-fallback.jpg`}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-left"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#06060A]/90 via-[#06060A]/55 to-transparent"
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
