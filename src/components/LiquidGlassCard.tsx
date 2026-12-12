import { ReactNode, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
  onClick?: () => void;
}

export function LiquidGlassCard({
  children,
  className = '',
  featured = false,
  onClick,
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`group/glass relative overflow-hidden rounded-[26px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        featured
          ? 'bg-white/[0.075] border border-[#A78BFA]/60 shadow-[0_28px_70px_rgba(0,0,0,0.68),0_0_44px_rgba(139,92,246,0.22),inset_0_1px_0_rgba(255,255,255,0.3)]'
          : 'bg-white/[0.035] border border-white/[0.11] shadow-[0_16px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] hover:bg-white/[0.075] hover:border-[#A78BFA]/55 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.62),0_0_38px_rgba(103,232,249,0.16),inset_0_1px_0_rgba(255,255,255,0.28)]'
      } backdrop-blur-[22px] backdrop-saturate-[170%] ${className}`}
    >
      {/* Dynamic Radial Spotlight Following Cursor */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : featured ? 0.35 : 0,
            background: `radial-gradient(460px circle at ${pointer.x}px ${pointer.y}px, rgba(103, 232, 249, 0.22), rgba(167, 139, 250, 0.14) 38%, transparent 72%)`,
          }}
        />
      )}

      {/* Luminous Specular Rim Highlight Under Mouse */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            padding: '1px',
            background: `radial-gradient(320px circle at ${pointer.x}px ${pointer.y}px, rgba(103, 232, 249, 0.65), rgba(167, 139, 250, 0.4) 40%, transparent 70%)`,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
