"use client";

import { type ElementData } from "@/lib/types";

// Simple pseudo-random number generator to have deterministic lines
const mulberry32 = (a: number) => {
    return () => {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
}

const Spectrogram = ({ element }: { element: ElementData }) => {
  const { atomicNumber } = element;
  const rand = mulberry32(atomicNumber);
  const numLines = Math.floor(rand() * 15) + 5; // 5 to 20 lines

  const lines = Array.from({ length: numLines }, () => {
    const position = rand() * 100;
    const hue = rand() * 360;
    const width = (rand() * 2) + 1; // 1px to 3px
    const opacity = rand() * 0.5 + 0.5; // 0.5 to 1.0
    return { position, hue, width, opacity };
  });

  return (
    <div className="w-full h-full relative overflow-hidden rounded-md">
      <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 50">
        {/* Background Gradient */}
        <defs>
          <linearGradient id="spectro-bg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'hsl(300, 40%, 10%)' }} />
            <stop offset="15%" style={{ stopColor: 'hsl(260, 50%, 15%)' }} />
            <stop offset="85%" style={{ stopColor: 'hsl(190, 50%, 15%)' }} />
            <stop offset="100%" style={{ stopColor: 'hsl(180, 40%, 10%)' }} />
          </linearGradient>
        </defs>
        <rect width="100" height="50" fill="url(#spectro-bg)" />

        {/* Emission Lines */}
        {lines.map((line, i) => (
          <rect
            key={i}
            x={line.position}
            y="0"
            width={line.width / 5} // make lines thinner relative to viewBox
            height="50"
            fill={`hsla(${line.hue}, 100%, 70%, ${line.opacity})`}
            shapeRendering="crispEdges"
          >
             <animate
              attributeName="opacity"
              values={`${line.opacity};${line.opacity * 0.6};${line.opacity}`}
              dur={`${(rand() * 2 + 1).toFixed(2)}s`}
              repeatCount="indefinite"
            />
          </rect>
        ))}
      </svg>
    </div>
  );
};

export { Spectrogram };
