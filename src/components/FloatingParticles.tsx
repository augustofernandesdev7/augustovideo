import React from "react";
import { useCurrentFrame } from "remotion";
import { JADE } from "../constants";

export const FloatingParticles: React.FC<{ count?: number }> = ({ count = 28 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }, (_, i) => {
        const seed = (i * 7919 + 1337) % 1000;
        const x = (seed * 3.71) % 100;
        const speedY = 0.06 + (seed % 100) / 1400;
        const speedX = ((seed % 40) - 20) / 8000;
        const size = 2 + (seed % 4);
        const opacity = 0.05 + (seed % 10) / 120;
        const phase = (seed % 300) / 300;
        const y = ((frame * speedY + phase * 100) % 110) - 10;
        const xDrift = x + frame * speedX;
        return (
          <div key={i} style={{
            position: "absolute",
            left: `${xDrift % 100}%`,
            top: `${y}%`,
            width: size, height: size,
            borderRadius: "50%",
            background: JADE,
            opacity,
          }} />
        );
      })}
    </div>
  );
};
