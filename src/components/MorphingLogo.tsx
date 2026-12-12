import { motion, useReducedMotion } from 'motion/react';

interface MorphingLogoProps {
  className?: string;
}

export function MorphingLogo({ className = 'w-8 h-8' }: MorphingLogoProps) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer morphing aperture frame */}
      <motion.rect
        x="6"
        y="6"
        width="24"
        height="24"
        stroke="currentColor"
        strokeWidth="1.6"
        initial={{ rx: 4, rotate: 0 }}
        animate={
          prefersReduced
            ? { rx: 4, rotate: 0 }
            : {
                rx: [4, 12, 2, 12, 4],
                rotate: [0, 45, 90, 135, 180],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: [0.65, 0, 0.35, 1],
        }}
        style={{ originX: '18px', originY: '18px' }}
      />

      {/* Counter-rotating geometric diamond */}
      <motion.rect
        x="11"
        y="11"
        width="14"
        height="14"
        stroke="var(--accent)"
        strokeWidth="1.6"
        initial={{ rx: 7, rotate: 45 }}
        animate={
          prefersReduced
            ? { rx: 2, rotate: 45 }
            : {
                rx: [7, 2, 7, 1, 7],
                rotate: [45, 0, -45, -90, -135],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: [0.65, 0, 0.35, 1],
        }}
        style={{ originX: '18px', originY: '18px' }}
      />

      {/* Precision center anchor */}
      <circle cx="18" cy="18" r="2.2" fill="var(--accent)" />
    </svg>
  );
}
