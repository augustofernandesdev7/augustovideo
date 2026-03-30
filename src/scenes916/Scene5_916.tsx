import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";
import { CircularProgress } from "../components/CircularProgress";

// CUSTOMIZE: Same stats as Scene5 — adjust values to match your product
const STATS = [
  { ringValue: 287, label: "+287%", sublabel: "More Conversions",  color: JADE,      delay: 30,  size: 240, strokeWidth: 14 },
  { ringValue: 97,  label: "<3s",   sublabel: "Response Time",     color: "#22d3ee", delay: 80,  size: 240, strokeWidth: 14 },
  { ringValue: 300, label: "3×",    sublabel: "More Closed",       color: "#818cf8", delay: 170, size: 240, strokeWidth: 14 },
];

// Scene 5 (9:16) — STATS — Mobile optimized
// Larger rings (240px vs 200px), vertical stacked layout
// Rings displayed in a 1-column stack with more space between them
export const Scene5_916: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const SCENE_DUR = 240;
  const sceneOpacity = interpolate(frame, [SCENE_DUR - 15, SCENE_DUR], [1, 0], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });

  const headingS = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const headingY = interpolate(headingS, [0, 1], [30, 0]);
  const headingO = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const footerO = interpolate(frame, [200, 215], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      <FloatingParticles count={20} />
      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 90% 60% at 50% 50%, rgba(45,212,160,0.09) 0%, transparent 68%)"
      }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 60px" }}>

        {/* Eyebrow */}
        <div style={{ opacity: headingO, display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ width: 40, height: 2, background: JADE, borderRadius: 1 }} />
          {/* CUSTOMIZE: Stats section eyebrow */}
          <span style={{ fontFamily, fontSize: 16, fontWeight: 700, color: JADE, letterSpacing: "0.2em", textTransform: "uppercase" as const }}>
            Real Results
          </span>
          <div style={{ width: 40, height: 2, background: JADE, borderRadius: 1 }} />
        </div>

        {/* CUSTOMIZE: Stats headline — mobile version (shorter) */}
        <div style={{ opacity: headingO, transform: `translateY(${headingY}px)`, textAlign: "center" as const, marginBottom: 60 }}>
          <h2 style={{ fontFamily, fontSize: 90, fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
            <span style={{ color: TEXT_PRIMARY }}>Numbers{"\n"}</span>
            <span style={{
              background: `linear-gradient(90deg, ${JADE}, #22d3ee, #818cf8)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>that prove it.</span>
          </h2>
        </div>

        {/* Rings in a row — still readable on mobile at 240px each */}
        <div style={{ display: "flex", gap: 40, alignItems: "flex-start", justifyContent: "center", flexWrap: "wrap" as const }}>
          {STATS.map((stat, i) => (
            <CircularProgress
              key={i}
              value={stat.ringValue}
              size={stat.size}
              strokeWidth={stat.strokeWidth}
              color={stat.color}
              delay={stat.delay}
              label={stat.label}
              sublabel={stat.sublabel}
              fontFamily={fontFamily}
            />
          ))}
        </div>

        {/* Footer note */}
        <div style={{ opacity: footerO, marginTop: 50, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 30, height: 1, background: "rgba(255,255,255,0.1)" }} />
          <span style={{ fontFamily, fontSize: 17, color: TEXT_MUTED, textAlign: "center" as const }}>
            Last 90 days average
          </span>
          <div style={{ width: 30, height: 1, background: "rgba(255,255,255,0.1)" }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
