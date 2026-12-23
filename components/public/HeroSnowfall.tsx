import type { CSSProperties } from 'react';

type Flake = {
  left: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  drift: number;
};

const FLAKES: Flake[] = [
  { left: 2, size: 3, opacity: 0.45, duration: 11, delay: -2, drift: 14 },
  { left: 5, size: 2, opacity: 0.3, duration: 14, delay: -7, drift: -10 },
  { left: 9, size: 4, opacity: 0.55, duration: 12, delay: -4, drift: 18 },
  { left: 12, size: 2, opacity: 0.35, duration: 15, delay: -9, drift: -14 },
  { left: 16, size: 5, opacity: 0.6, duration: 13, delay: -1, drift: 12 },
  { left: 19, size: 3, opacity: 0.4, duration: 16, delay: -11, drift: -18 },
  { left: 23, size: 2, opacity: 0.25, duration: 12, delay: -6, drift: 10 },
  { left: 26, size: 4, opacity: 0.5, duration: 14, delay: -3, drift: -12 },
  { left: 30, size: 3, opacity: 0.35, duration: 17, delay: -13, drift: 16 },
  { left: 33, size: 5, opacity: 0.65, duration: 12, delay: -8, drift: -10 },
  { left: 37, size: 2, opacity: 0.3, duration: 15, delay: -5, drift: 14 },
  { left: 40, size: 3, opacity: 0.45, duration: 13, delay: -10, drift: -16 },
  { left: 44, size: 4, opacity: 0.5, duration: 16, delay: -2, drift: 12 },
  { left: 47, size: 2, opacity: 0.25, duration: 18, delay: -12, drift: -10 },
  { left: 51, size: 3, opacity: 0.4, duration: 14, delay: -7, drift: 18 },
  { left: 54, size: 5, opacity: 0.55, duration: 12, delay: -4, drift: -14 },
  { left: 58, size: 2, opacity: 0.3, duration: 15, delay: -9, drift: 10 },
  { left: 61, size: 4, opacity: 0.5, duration: 13, delay: -1, drift: -12 },
  { left: 65, size: 3, opacity: 0.35, duration: 17, delay: -11, drift: 14 },
  { left: 68, size: 2, opacity: 0.4, duration: 14, delay: -6, drift: -10 },
  { left: 72, size: 4, opacity: 0.55, duration: 12, delay: -3, drift: 16 },
  { left: 75, size: 3, opacity: 0.3, duration: 15, delay: -8, drift: -14 },
  { left: 79, size: 5, opacity: 0.6, duration: 13, delay: -5, drift: 12 },
  { left: 82, size: 2, opacity: 0.35, duration: 16, delay: -10, drift: -18 },
  { left: 85, size: 4, opacity: 0.5, duration: 14, delay: -2, drift: 10 },
  { left: 88, size: 3, opacity: 0.4, duration: 17, delay: -12, drift: -12 },
  { left: 91, size: 2, opacity: 0.25, duration: 12, delay: -7, drift: 16 },
  { left: 94, size: 5, opacity: 0.55, duration: 13, delay: -4, drift: -10 },
  { left: 96, size: 3, opacity: 0.35, duration: 15, delay: -9, drift: 14 },
  { left: 98, size: 2, opacity: 0.4, duration: 14, delay: -1, drift: -10 },
  { left: 7, size: 3, opacity: 0.3, duration: 18, delay: -15, drift: 12 },
  { left: 35, size: 2, opacity: 0.45, duration: 16, delay: -14, drift: -16 },
];

export default function HeroSnowfall() {
  return (
    <div
      aria-hidden="true"
      className="hero-snow pointer-events-none fixed inset-0 z-[25] overflow-hidden"
    >
      {FLAKES.map((flake, index) => {
        const style = {
          left: `${flake.left}%`,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          '--snow-opacity': flake.opacity,
          '--snow-drift': `${flake.drift}px`,
          animationDuration: `${flake.duration}s`,
          animationDelay: `${flake.delay}s`,
        } as CSSProperties;
        return <span key={index} className="hero-snowflake" style={style} />;
      })}
    </div>
  );
}
