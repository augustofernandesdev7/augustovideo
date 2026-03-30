import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { JADE } from "../constants";

export const ScanLine: React.FC<{ startFrame?: number; duration?: number }> = ({
  startFrame = 0, duration = 30,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, startFrame + duration], [0, 110], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });
  const opacity = interpolate(frame, [startFrame, startFrame + 3, startFrame + duration - 3, startFrame + duration], [0, 0.8, 0.8, 0], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });
  return (
    <div style={{
      position: "absolute", left: 0, right: 0,
      top: `${p}%`, height: 4, pointerEvents: "none",
      background: `linear-gradient(90deg, transparent 0%, ${JADE} 30%, ${JADE} 70%, transparent 100%)`,
      filter: "blur(3px)",
      opacity,
    }} />
  );
};
