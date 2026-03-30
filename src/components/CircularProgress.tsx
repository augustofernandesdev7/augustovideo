import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Props {
  value: number; // 0-100
  size: number;
  strokeWidth: number;
  color: string;
  delay: number;
  label: string;
  sublabel: string;
  fontFamily: string;
}

export const CircularProgress: React.FC<Props> = ({
  value, size, strokeWidth, color, delay, label, sublabel, fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const prog = spring({ frame: frame - delay, fps, config: { damping: 28, stiffness: 55 }, durationInFrames: 70 });
  const dashOffset = circumference * (1 - (prog * value / 100));
  const displayVal = Math.round(prog * value);
  const scaleIn = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 180 } });

  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
      transform: `scale(${scaleIn})`,
    }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth}
            strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={dashOffset}
            style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontFamily, fontSize: size * 0.22, fontWeight: 800, color: "white", lineHeight: 1 }}>
            {label.startsWith("+") ? `+${displayVal}%` : label.includes("×") ? `${Math.ceil(prog * 3)}×` : `<3s`}
          </span>
          <span style={{ fontFamily, fontSize: size * 0.1, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>
            {sublabel}
          </span>
        </div>
      </div>
    </div>
  );
};
