import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";
import { CircularProgress } from "../components/CircularProgress";

// CUSTOMIZE: Replace with your real metrics/stats
// ringValue: 0-300+ (values over 100 = full ring + overflow visual)
// label: large text shown inside the ring (must start with "+" for % format, "×" for multiplier, or anything else for raw)
// sublabel: small text below the label
// color: ring color (mix with ACCENT for visual variety)
// delay: frame when this ring starts animating (stagger for narration sync)
// Narration timing at 130 WPM:
//   Stat 1 mentioned at ~f0  → delay: 30
//   Stat 2 mentioned at ~f80 → delay: 80
//   Stat 3 mentioned at ~f170 → delay: 170
const STATS = [
  { ringValue: 287, label: "+287%", sublabel: "More Conversions",    color: JADE,      delay: 30,  size: 200, strokeWidth: 12 },
  { ringValue: 97,  label: "<3s",   sublabel: "Response Time",       color: "#22d3ee", delay: 80,  size: 200, strokeWidth: 12 },
  { ringValue: 300, label: "3×",    sublabel: "More Deals Closed",   color: "#818cf8", delay: 170, size: 200, strokeWidth: 12 },
];

// Scene 5 — STATS (Key Metrics / Results)
// Duration: 255f (8.5s) — starts at absolute f990
// Narration: starts at absolute f995 (scene-relative f5)
// Visual sync:
//   f0  → heading and eyebrow animate in
//   f30 → first ring starts filling (narrator says first stat)
//   f80 → second ring starts (narrator says second stat)
//   f170 → third ring starts (narrator says third stat)
//   f200 → footer note fades in
//   f205 → comparison legend fades in
export const Scene5: React.FC = () => {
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
  const compO = interpolate(frame, [205, 220], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      <FloatingParticles count={24} />
      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(45,212,160,0.09) 0%, transparent 68%)"
      }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 120px" }}>

        {/* Eyebrow */}
        <div style={{ opacity: headingO, display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <div style={{ width: 32, height: 2, background: JADE, borderRadius: 1 }} />
          {/* CUSTOMIZE: Eyebrow label */}
          <span style={{ fontFamily, fontSize: 13, fontWeight: 700, color: JADE, letterSpacing: "0.2em", textTransform: "uppercase" as const }}>
            Real Results
          </span>
          <div style={{ width: 32, height: 2, background: JADE, borderRadius: 1 }} />
        </div>

        {/* CUSTOMIZE: Stats section headline */}
        <div style={{ opacity: headingO, transform: `translateY(${headingY}px)`, textAlign: "center" as const, marginBottom: 56 }}>
          <h2 style={{ fontFamily, fontSize: 80, fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
            <span style={{ color: TEXT_PRIMARY }}>The numbers{"\n"}</span>
            <span style={{
              background: `linear-gradient(90deg, ${JADE}, #22d3ee, #818cf8)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>speak for themselves.</span>
          </h2>
        </div>

        {/* Circular progress rings */}
        <div style={{ display: "flex", gap: 72, alignItems: "flex-start" }}>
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

        {/* CUSTOMIZE: Comparison legend — change "Your Brand" to your product name */}
        <div style={{ opacity: compO, display: "flex", gap: 40, marginTop: 32, justifyContent: "center", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: JADE }} />
            <span style={{ fontFamily, fontSize: 14, color: TEXT_MUTED }}>Your Brand</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
            <span style={{ fontFamily, fontSize: 14, color: "rgba(255,255,255,0.25)" }}>Market average</span>
          </div>
        </div>

        {/* CUSTOMIZE: Footer citation — change to your data source */}
        <div style={{ opacity: footerO, marginTop: 40, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.1)" }} />
          <span style={{ fontFamily, fontSize: 14, color: TEXT_MUTED }}>
            Average of last 90 days across Your Brand customers
          </span>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.1)" }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
