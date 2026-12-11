"use client";

import { useMemo } from "react";

// ❄️ Snowfall Configuration
const config = {
  count: 250, // Number of snowflakes
  minSize: 3, // Minimum size (px)
  maxSize: 9, // Maximum size (px)
  minDuration: 8, // Fastest falling speed (seconds)
  maxDuration: 18, // Slowest falling speed (seconds)
  minOpacity: 0.3, // Minimum transparency
  maxOpacity: 0.8, // Maximum visibility
  maxDrift: 50, // Horizontal movement (px)
  color: "#ffffff", // Snowflake color
  zIndex: 9999, // Layer position
  blur: 0, // Snowflake blur (px)
};

export default function Snowfall() {
  const snowflakes = useMemo(() => {
    const random = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    return Array.from({ length: config.count }, (_, i) => ({
      id: i,
      left: random(0, 100),
      size: random(config.minSize, config.maxSize),
      duration: random(config.minDuration, config.maxDuration),
      delay: random(-20, 0),
      opacity: random(config.minOpacity, config.maxOpacity),
      drift: random(-config.maxDrift, config.maxDrift),
    }));
  }, []);

  return (
    <>
      <style jsx global>{`
        @keyframes snowfall {
          0% {
            transform: translate3d(0, -10px, 0);
          }

          50% {
            transform: translate3d(calc(var(--drift) * 0.5), 50vh, 0);
          }

          100% {
            transform: translate3d(var(--drift), 110vh, 0);
          }
        }

        .snowflake {
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .snowflake {
            animation: none !important;
            display: none;
          }
        }
      `}</style>

      <div
        className="fixed inset-0 w-full h-screen overflow-hidden pointer-events-none"
        style={{ zIndex: config.zIndex }}
        aria-hidden="true"
      >
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake absolute top-[-10px] rounded-full"
            style={
              {
                left: `${flake.left}%`,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                backgroundColor: config.color,
                filter: `blur(${config.blur}px)`,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
                "--drift": `${flake.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </>
  );
}
