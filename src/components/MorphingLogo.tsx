import { motion, useReducedMotion } from 'motion/react';

interface MorphingLogoProps {
  className?: string;
}

export function MorphingLogo({ className = 'w-9 h-9' }: MorphingLogoProps) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="yas-logo-grad" x1="12" y1="12" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67E8F9" />
          <stop offset="0.55" stopColor="#C4B5FD" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
      </defs>

      {/* Outer liquid-glass motion frame */}
      <rect
        x="7"
        y="7"
        width="70"
        height="70"
        rx="22"
        fill="rgba(255,255,255,0.045)"
        stroke="url(#yas-logo-grad)"
        strokeWidth="2.2"
      />

      {/* 4 Crystalline Jasmine Petals (Option 2) with calm breathing rotation */}
      <motion.g
        initial={{ rotate: 0, scale: 1 }}
        animate={
          prefersReduced
            ? { rotate: 0, scale: 1 }
            : {
                rotate: [0, 90, 90, 180, 180],
                scale: [1, 0.94, 1, 0.94, 1],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
        style={{ originX: '42px', originY: '42px' }}
      >
        <path d="M42 15C47.5 23 47.5 32 42 39C36.5 32 36.5 23 42 15Z" fill="#FFFFFF" fillOpacity="0.92" />
        <path d="M42 69C36.5 61 36.5 52 42 45C47.5 52 47.5 61 42 69Z" fill="url(#yas-logo-grad)" fillOpacity="0.88" />
        <path d="M15 42C23 36.5 32 36.5 39 42C32 47.5 23 47.5 15 42Z" fill="url(#yas-logo-grad)" fillOpacity="0.75" />
        <path d="M69 42C61 47.5 52 47.5 45 42C52 36.5 61 36.5 69 42Z" fill="#FFFFFF" fillOpacity="0.8" />
      </motion.g>

      {/* Center luminous core */}
      <circle cx="42" cy="42" r="4.5" fill="#06060A" stroke="#67E8F9" strokeWidth="2.4" />
    </svg>
  );
}
