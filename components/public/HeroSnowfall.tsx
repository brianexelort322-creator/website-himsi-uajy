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
  { left: 4, size: 3, opacity: 0.45, duration: 11, delay: -2, drift: 14 },
  { left: 9, size: 2, opacity: 0.3, duration: 14, delay: -7, drift: -10 },
  { left: 14, size: 4, opacity: 0.55, duration: 12, delay: -4, drift: 18 },
  { left: 20, size: 2, opacity: 0.35, duration: 15, delay: -9, drift: -14 },
  { left: 26, size: 5, opacity: 0.6, duration: 13, delay: -1, drift: 12 },
  { left: 31, size: 3, opacity: 0.4, duration: 16, delay: -11, drift: -18 },
  { left: 37, size: 2, opacity: 0.25, duration: 12, delay: -6, drift: 10 },
  { left: 42, size: 4, opacity: 0.5, duration: 14, delay: -3, drift: -12 },
  { left: 48, size: 3, opacity: 0.35, duration: 17, delay: -13, drift: 16 },
  { left: 53, size: 5, opacity: 0.65, duration: 12, delay: -8, drift: -10 },
  { left: 59, size: 2, opacity: 0.3, duration: 15, delay: -5, drift: 14 },
  { left: 64, size: 3, opacity: 0.45, duration: 13, delay: -10, drift: -16 },
  { left: 69, size: 4, opacity: 0.5, duration: 16, delay: -2, drift: 12 },
  { left: 74, size: 2, opacity: 0.25, duration: 18, delay: -12, drift: -10 },
  { left: 79, size: 3, opacity: 0.4, duration: 14, delay: -7, drift: 18 },
  { left: 84, size: 5, opacity: 0.55, duration: 12, delay: -4, drift: -14 },
  { left: 88, size: 2, opacity: 0.3, duration: 15, delay: -9, drift: 10 },
  { left: 92, size: 4, opacity: 0.5, duration: 13, delay: -1, drift: -12 },
  { left: 96, size: 3, opacity: 0.35, duration: 17, delay: -11, drift: 14 },
  { left: 99, size: 2, opacity: 0.4, duration: 14, delay: -6, drift: -10 },
];

export default function HeroSnowfall() {
  return (
    <div
      aria-hidden="true"
      className="hero-snow pointer-events-none absolute inset-0 z-[5] overflow-hidden"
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
