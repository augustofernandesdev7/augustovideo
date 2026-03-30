import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";
import { ScanLine } from "../components/ScanLine";

// CUSTOMIZE: Replace these with your real problem-statement notifications
// These are the "pain points" your product solves — shown as a list
const NOTIFICATIONS = [
  "Customer A — waiting for a response...",
  "Customer B — new lead, no contact yet",
  "Customer C — 3 hours without reply",
  "Customer D — lost to competitor",
  "Customer E — never received an answer",
];

// Scene 1 — HOOK (Problem Statement)
// Duration: 315f (10.5s) — fades out at f285
// Narration: starts at absolute f5 (scene-relative f5)
// Visual sync:
//   f0   → eyebrow label fades in
//   f0   → Line 1 "YOUR_HEADLINE" slides from left
//   f50  → Line 2 danger text slides from right
//   f32  → divider line grows
//   f80  → notifications appear staggered (1 per 10f)
//   f88  → lead counter appears
//   f110 → pain point quote box pops in
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const FADE_OUT_START = 285;

  const sceneOpacity = interpolate(frame, [FADE_OUT_START, 300], [1, 0], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });

  const eyeOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  // CUSTOMIZE: Line 1 — your primary hook statement
  const l1s = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const l1x = interpolate(l1s, [0, 1], [-80, 0]);
  const l1o = interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  // CUSTOMIZE: Line 2 — the "problem" text (shown in danger red)
  const l2s = spring({ frame: frame - 50, fps, config: { damping: 18, stiffness: 200 } });
  const l2x = interpolate(l2s, [0, 1], [80, 0]);
  const l2o = interpolate(frame, [50, 64], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  // Pain point box (the supporting statistic)
  const boxScale = spring({ frame: frame - 110, fps, config: { damping: 14, stiffness: 180 } });
  const boxO = interpolate(frame, [110, 125], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  // CUSTOMIZE: Change target count to your real metric (unanswered leads, missed calls, etc.)
  const leadsCount = Math.floor(interpolate(frame, [90, 160], [0, 237], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const }));
  const countO = interpolate(frame, [88, 102], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const lineW = interpolate(frame, [32, 55], [0, 260], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      <FloatingParticles count={22} />
      <ScanLine startFrame={0} duration={28} />

      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(45,212,160,0.07) 0%, transparent 70%)"
      }} />

      <AbsoluteFill style={{
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "0 140px",
      }}>
        {/* CUSTOMIZE: Eyebrow label — e.g. "The Problem", "The Challenge", etc. */}
        <div style={{ opacity: eyeOpacity, display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div style={{ width: 3, height: 20, background: JADE, borderRadius: 2 }} />
          <span style={{ fontFamily, fontSize: 14, fontWeight: 700, color: JADE, letterSpacing: "0.22em", textTransform: "uppercase" as const }}>
            The Problem
          </span>
        </div>

        {/* CUSTOMIZE: Line 1 headline — your problem setup */}
        <div style={{ opacity: l1o, transform: `translateX(${l1x}px)` }}>
          <span style={{ fontFamily, fontSize: 96, fontWeight: 700, color: TEXT_PRIMARY, lineHeight: 1.05, display: "block" }}>
            YOUR_HEADLINE_HERE.
          </span>
        </div>
        {/* CUSTOMIZE: Line 2 — the problem/danger (stays red for visual impact) */}
        <div style={{ opacity: l2o, transform: `translateX(${l2x}px)`, marginBottom: 36 }}>
          <span style={{ fontFamily, fontSize: 96, fontWeight: 800, lineHeight: 1.05, display: "block",
            background: `linear-gradient(90deg, #ef4444, #dc2626)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            YOUR_PROBLEM_HERE.
          </span>
        </div>

        {/* Divider */}
        <div style={{ width: lineW, height: 2, background: `linear-gradient(90deg, ${JADE}, transparent)`, marginBottom: 36 }} />

        {/* CUSTOMIZE: Notification items — these appear staggered, synced to narration */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
          {NOTIFICATIONS.map((text, i) => {
            const d = 80 + i * 10;
            const no = interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
            const ns = spring({ frame: frame - d, fps, config: { damping: 18, stiffness: 220 } });
            const ny = interpolate(ns, [0, 1], [22, 0]);
            return (
              <div key={i} style={{ opacity: no, transform: `translateY(${ny}px)`,
                display: "inline-flex", alignItems: "center", gap: 12, alignSelf: "flex-start",
                background: "rgba(45,212,160,0.06)", border: "1px solid rgba(45,212,160,0.18)",
                borderRadius: 10, padding: "10px 18px",
              }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444",
                  boxShadow: `0 0 ${4 + Math.sin(frame * 0.4 + i * 0.8) * 4}px #ef4444`,
                  flexShrink: 0 }} />
                {/* CUSTOMIZE: Replace this icon with any SVG relevant to your product */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill={JADE}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span style={{ fontFamily, fontSize: 15, color: TEXT_MUTED }}>{text}</span>
                <div style={{ marginLeft: "auto", background: "rgba(239,68,68,0.9)", borderRadius: 100, width: 20, height: 20,
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <span style={{ fontFamily, fontSize: 11, fontWeight: 700, color: "white" }}>{i+1}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CUSTOMIZE: Live counter — change label and target count */}
        <div style={{ opacity: countO, marginBottom: 24, display: "inline-flex", alignItems: "center", gap: 10,
          background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 100, padding: "8px 20px" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444",
            boxShadow: `0 0 ${6 + Math.sin(frame * 0.5) * 4}px #ef4444` }} />
          <span style={{ fontFamily, fontSize: 16, fontWeight: 700, color: "#ef4444" }}>
            {leadsCount} missed opportunities today
          </span>
        </div>

        {/* CUSTOMIZE: Supporting quote / statistic */}
        <div style={{ opacity: boxO, transform: `scale(${boxScale})`, alignSelf: "flex-start" }}>
          <div style={{
            borderLeft: `4px solid ${JADE}`,
            background: "rgba(45,212,160,0.05)", borderRadius: "0 12px 12px 0",
            padding: "18px 28px 18px 20px",
          }}>
            <span style={{ fontFamily, fontSize: 24, fontWeight: 600, color: TEXT_PRIMARY, lineHeight: 1.5 }}>
              "81% of customers close with whoever responds{" "}
              <span style={{ color: JADE }}>first.</span>"
            </span>
            <div style={{ marginTop: 8 }}>
              {/* CUSTOMIZE: Change this citation to your source */}
              <span style={{ fontFamily, fontSize: 13, color: TEXT_MUTED }}>— Research Study 2024</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
