import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { JADE } from "../constants";

export const PulseRing: React.FC<{ startFrame: number; color?: string; size?: number }> = ({
  startFrame, color = JADE, size = 200,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + 45], [0, 1], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });
  const d = p * size;
  const opacity = interpolate(p, [0, 0.1, 0.8, 1], [0, 0.5, 0.3, 0]);
  if (frame < startFrame) return null;
  return (
    <div style={{
      position: "absolute", pointerEvents: "none",
      width: d, height: d,
      borderRadius: "50%",
      border: `2px solid ${color}`,
      opacity,
      transform: "translate(-50%, -50%)",
      left: "50%", top: "50%",
    }} />
  );
};
