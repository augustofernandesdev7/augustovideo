import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";
import { ScanLine } from "../components/ScanLine";

// CUSTOMIZE: Same notifications as Scene1 — replace with your pain points
const NOTIFICATIONS = [
  "Customer A — waiting for a response...",
  "Customer B — new lead, no contact yet",
  "Customer C — 3 hours without reply",
  "Customer D — lost to competitor",
  "Customer E — never received an answer",
];

// Scene 1 (9:16) — HOOK — Mobile optimized
// Key differences vs 16:9:
// - Larger font sizes (110px headlines vs 96px)
// - Vertical stack layout, no horizontal split
// - More padding on sides, smaller padding relative to width
// - Fewer notifications shown (3 instead of 5) to fit screen
export const Scene1_916: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const FADE_OUT_START = 285;
  const sceneOpacity = interpolate(frame, [FADE_OUT_START, 300], [1, 0], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });

  const eyeOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const l1s = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const l1x = interpolate(l1s, [0, 1], [-80, 0]);
  const l1o = interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const l2s = spring({ frame: frame - 50, fps, config: { damping: 18, stiffness: 200 } });
  const l2x = interpolate(l2s, [0, 1], [80, 0]);
  const l2o = interpolate(frame, [50, 64], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const boxScale = spring({ frame: frame - 110, fps, config: { damping: 14, stiffness: 180 } });
  const boxO = interpolate(frame, [110, 125], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const leadsCount = Math.floor(interpolate(frame, [90, 160], [0, 237], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const }));
  const countO = interpolate(frame, [88, 102], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const lineW = interpolate(frame, [32, 55], [0, 320], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      <FloatingParticles count={18} />
      <ScanLine startFrame={0} duration={28} />

      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 90% 60% at 50% 45%, rgba(45,212,160,0.07) 0%, transparent 70%)"
      }} />

      <AbsoluteFill style={{
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "0 60px",
      }}>
        {/* CUSTOMIZE: Eyebrow label */}
        <div style={{ opacity: eyeOpacity, display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <div style={{ width: 3, height: 24, background: JADE, borderRadius: 2 }} />
          <span style={{ fontFamily, fontSize: 18, fontWeight: 700, color: JADE, letterSpacing: "0.22em", textTransform: "uppercase" as const }}>
            The Problem
          </span>
        </div>

        {/* CUSTOMIZE: Line 1 — larger for mobile */}
        <div style={{ opacity: l1o, transform: `translateX(${l1x}px)` }}>
          <span style={{ fontFamily, fontSize: 110, fontWeight: 700, color: TEXT_PRIMARY, lineHeight: 1.0, display: "block" }}>
            YOUR_HEADLINE.
          </span>
        </div>
        {/* CUSTOMIZE: Line 2 — danger text */}
        <div style={{ opacity: l2o, transform: `translateX(${l2x}px)`, marginBottom: 40 }}>
          <span style={{ fontFamily, fontSize: 110, fontWeight: 800, lineHeight: 1.0, display: "block",
            background: `linear-gradient(90deg, #ef4444, #dc2626)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            YOUR_PROBLEM.
          </span>
        </div>

        <div style={{ width: lineW, height: 2, background: `linear-gradient(90deg, ${JADE}, transparent)`, marginBottom: 40 }} />

        {/* Show fewer notifications on mobile (3 of 5) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 40 }}>
          {NOTIFICATIONS.slice(0, 3).map((text, i) => {
            const d = 80 + i * 10;
            const no = interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
            const ns = spring({ frame: frame - d, fps, config: { damping: 18, stiffness: 220 } });
            const ny = interpolate(ns, [0, 1], [22, 0]);
            return (
              <div key={i} style={{ opacity: no, transform: `translateY(${ny}px)`,
                display: "inline-flex", alignItems: "center", gap: 14,
                background: "rgba(45,212,160,0.06)", border: "1px solid rgba(45,212,160,0.18)",
                borderRadius: 14, padding: "14px 22px",
              }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444",
                  boxShadow: `0 0 ${4 + Math.sin(frame * 0.4 + i * 0.8) * 4}px #ef4444`, flexShrink: 0 }} />
                <span style={{ fontFamily, fontSize: 20, color: TEXT_MUTED }}>{text}</span>
              </div>
            );
          })}
        </div>

        {/* Counter */}
        <div style={{ opacity: countO, marginBottom: 28, display: "inline-flex", alignItems: "center", gap: 12,
          background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 100, padding: "10px 24px" }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444",
            boxShadow: `0 0 ${6 + Math.sin(frame * 0.5) * 4}px #ef4444` }} />
          <span style={{ fontFamily, fontSize: 20, fontWeight: 700, color: "#ef4444" }}>
            {leadsCount} missed today
          </span>
        </div>

        {/* Pain point quote */}
        <div style={{ opacity: boxO, transform: `scale(${boxScale})` }}>
          <div style={{
            borderLeft: `5px solid ${JADE}`,
            background: "rgba(45,212,160,0.05)", borderRadius: "0 14px 14px 0",
            padding: "22px 32px 22px 24px",
          }}>
            <span style={{ fontFamily, fontSize: 28, fontWeight: 600, color: TEXT_PRIMARY, lineHeight: 1.5 }}>
              "81% close with whoever responds{" "}
              <span style={{ color: JADE }}>first."</span>
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
