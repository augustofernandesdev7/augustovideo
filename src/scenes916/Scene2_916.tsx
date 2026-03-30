import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";
import { PulseRing } from "../components/PulseRing";

// CUSTOMIZE: Replace with your brand logo SVG
const Logo: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="47" fill="rgba(45,212,160,0.1)" stroke={JADE} strokeWidth="2"/>
    <path d="M68 28 A26 26 0 1 0 68 72 L56 72 A14 14 0 1 1 56 28 Z" fill={JADE}/>
  </svg>
);

// Scene 2 (9:16) — REVEAL — Mobile optimized
// Larger logo (130px vs 96px), larger brand name (120px vs 100px)
export const Scene2_916: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const SCENE_DUR = 120;
  const sceneOpacity = interpolate(frame, [SCENE_DUR - 15, SCENE_DUR], [1, 0], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });

  const sweepX = interpolate(frame, [0, 28], [-1080, 1080], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const sweepOpacity = interpolate(frame, [0, 3, 25, 35], [0, 1, 1, 0], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const logoScale = spring({ frame: frame - 18, fps, config: { damping: 12, stiffness: 180 } });
  const logoO = interpolate(frame, [18, 30], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const titleS = spring({ frame: frame - 31, fps, config: { damping: 18, stiffness: 200 } });
  const titleY = interpolate(titleS, [0, 1], [30, 0]);
  const titleO = interpolate(frame, [31, 45], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const lineW = interpolate(frame, [42, 68], [0, 500], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const tagS = spring({ frame: frame - 54, fps, config: { damping: 18, stiffness: 200 } });
  const tagY = interpolate(tagS, [0, 1], [18, 0]);
  const tagO = interpolate(frame, [54, 68], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const urlScale = spring({ frame: frame - 72, fps, config: { damping: 12, stiffness: 200 } });
  const urlO = interpolate(frame, [72, 84], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      <FloatingParticles count={20} />

      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 55% at 50% 50%, rgba(45,212,160,0.12) 0%, transparent 70%)"
      }} />

      <div style={{
        position: "absolute", top: "50%", left: 0, right: 0,
        height: 10, marginTop: -5,
        background: `linear-gradient(90deg, transparent, ${JADE}, transparent)`,
        transform: `translateX(${sweepX}px)`,
        filter: "blur(4px)",
        opacity: sweepOpacity,
      }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 60px" }}>

        <div style={{ position: "relative", opacity: logoO, transform: `scale(${logoScale})`, marginBottom: 36 }}>
          <PulseRing startFrame={30} color={JADE} size={280} />
          <PulseRing startFrame={42} color={JADE} size={380} />
          <PulseRing startFrame={56} color={JADE} size={480} />
          <Logo size={130} />
        </div>

        {/* CUSTOMIZE: Brand name — larger for mobile */}
        <div style={{ opacity: titleO, transform: `translateY(${titleY}px)` }}>
          <span style={{ fontFamily, fontSize: 120, fontWeight: 800, lineHeight: 1,
            background: `linear-gradient(135deg, #ffffff 0%, ${JADE} 100%)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            textAlign: "center" as const, display: "block",
          }}>
            Your Brand
          </span>
        </div>

        <div style={{
          width: lineW, height: 3, marginTop: 16, marginBottom: 24,
          background: `linear-gradient(90deg, rgba(45,212,160,0.3), ${JADE}, rgba(45,212,160,0.3))`,
          borderRadius: 2,
        }} />

        {/* CUSTOMIZE: Tagline */}
        <div style={{ opacity: tagO, transform: `translateY(${tagY}px)`, marginBottom: 36, textAlign: "center" as const }}>
          <span style={{ fontFamily, fontSize: 30, fontWeight: 400, color: TEXT_MUTED, letterSpacing: "0.02em", lineHeight: 1.5 }}>
            Your tagline goes here.
          </span>
        </div>

        {/* CUSTOMIZE: URL */}
        <div style={{ opacity: urlO, transform: `scale(${urlScale})` }}>
          <div style={{
            background: "rgba(45,212,160,0.08)", border: `1px solid rgba(45,212,160,0.35)`,
            borderRadius: 100, padding: "14px 40px",
          }}>
            <span style={{ fontFamily, fontSize: 26, fontWeight: 600, color: JADE, letterSpacing: "0.1em" }}>
              yourproduct.com
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
