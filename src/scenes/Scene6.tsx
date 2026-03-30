import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";
import { PulseRing } from "../components/PulseRing";

// CUSTOMIZE: Replace with your actual brand logo SVG
const Logo: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="47" fill="rgba(45,212,160,0.1)" stroke={JADE} strokeWidth="2"/>
    {/* CUSTOMIZE: Replace with your logo path */}
    <path d="M68 28 A26 26 0 1 0 68 72 L56 72 A14 14 0 1 1 56 28 Z" fill={JADE}/>
  </svg>
);

// CUSTOMIZE: These 3 words appear one by one as the narrator speaks them
// Match to your narration script — short, punchy action words work best
// "Feche." / the last word is highlighted in ACCENT color
const WORDS = ["Automate.", "Convert.", "Close."];

// Scene 6 — CTA (Call to Action)
// Duration: 285f (9.5s) — starts at absolute f1215
// Narration: starts at absolute f1220 (scene-relative f5)
// Visual sync:
//   f0   → logo scales in with pulse rings
//   f5   → word 1 punches in (narrator says word 1)
//   f65  → word 2 punches in (narrator says word 2)
//   f130 → word 3 punches in (narrator says word 3) — shown in ACCENT color
//   f155 → subtitle fades in
//   f170 → divider line grows
//   f175 → star rating appears
//   f180 → URL badge pops in with pulse glow
//   f200 → footer credit
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const logoO = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const subO = interpolate(frame, [155, 170], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const ratingO = interpolate(frame, [175, 188], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const ratingS = spring({ frame: frame - 175, fps, config: { damping: 14, stiffness: 220 } });
  const ratingY = interpolate(ratingS, [0, 1], [12, 0]);
  const subS = spring({ frame: frame - 155, fps, config: { damping: 18, stiffness: 200 } });
  const subY = interpolate(subS, [0, 1], [16, 0]);

  const lineW = interpolate(frame, [170, 192], [0, 440], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const urlScale = spring({ frame: frame - 180, fps, config: { damping: 10, stiffness: 200 } });
  const urlO = interpolate(frame, [180, 194], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const urlGlow = 20 + Math.sin(frame * 0.12) * 12;

  const footerO = interpolate(frame, [200, 215], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <FloatingParticles count={30} />
      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 55% 55% at 50% 52%, rgba(45,212,160,0.13) 0%, transparent 70%)"
      }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" as const }}>

        {/* Logo with pulse rings */}
        <div style={{ position: "relative", opacity: logoO, transform: `scale(${logoScale})`, marginBottom: 28 }}>
          <PulseRing startFrame={12} color={JADE} size={250} />
          <PulseRing startFrame={26} color={JADE} size={340} />
          <Logo size={88} />
        </div>

        {/* CUSTOMIZE: CTA words — these punch in one at a time as narrator speaks */}
        {/* Delays: word 1 @f5, word 2 @f65, word 3 @f130 */}
        <div style={{ display: "flex", gap: 20, marginBottom: 24, flexWrap: "wrap" as const, justifyContent: "center" }}>
          {WORDS.map((word, i) => {
            const delay = [5, 65, 130][i];
            const ws = spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 280 } });
            const wScale = interpolate(ws, [0, 1], [1.3, 1.0]);
            const wy = interpolate(ws, [0, 1], [24, 0]);
            const wo = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
            const isLast = i === WORDS.length - 1;
            return (
              <div key={word} style={{ opacity: wo, transform: `translateY(${wy}px) scale(${wScale})` }}>
                <span style={{
                  fontFamily, fontSize: 72, fontWeight: 800, lineHeight: 1,
                  color: isLast ? JADE : TEXT_PRIMARY,
                  filter: isLast ? `drop-shadow(0 0 20px ${JADE})` : "none",
                }}>
                  {word}
                </span>
              </div>
            );
          })}
        </div>

        {/* CUSTOMIZE: CTA subtitle — what the viewer should do */}
        <div style={{ opacity: subO, transform: `translateY(${subY}px)`, marginBottom: 32 }}>
          <p style={{ fontFamily, fontSize: 22, fontWeight: 400, color: TEXT_MUTED, letterSpacing: "0.02em", lineHeight: 1.6, margin: 0 }}>
            The product your team needs to{"\n"}never miss another opportunity.
          </p>
        </div>

        {/* CUSTOMIZE: Star rating — change stars and review count */}
        <div style={{ opacity: ratingO, transform: `translateY(${ratingY}px)`, marginBottom: 24 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", gap: 3 }}>
              {[0,1,2,3,4].map(s => (
                <svg key={s} width="18" height="18" viewBox="0 0 24 24" fill="#fbbf24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <span style={{ fontFamily, fontSize: 16, fontWeight: 700, color: "#fbbf24" }}>4.9</span>
            {/* CUSTOMIZE: Number of companies / reviews */}
            <span style={{ fontFamily, fontSize: 14, color: TEXT_MUTED }}>/ 500+ companies</span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: lineW, height: 2, background: `linear-gradient(90deg, transparent, ${JADE}, transparent)`, marginBottom: 32, borderRadius: 1 }} />

        {/* CUSTOMIZE: Your product URL — this is the most prominent CTA element */}
        <div style={{ opacity: urlO, transform: `scale(${urlScale})` }}>
          <div style={{
            background: "rgba(45,212,160,0.08)", border: `1px solid rgba(45,212,160,0.35)`,
            borderRadius: 100, padding: "16px 44px",
            boxShadow: `0 0 ${urlGlow}px rgba(45,212,160,0.35)`,
          }}>
            <span style={{ fontFamily, fontSize: 36, fontWeight: 700, color: "white", letterSpacing: "0.06em" }}>
              yourproduct.com
            </span>
          </div>
        </div>

        {/* CUSTOMIZE: Footer credit line */}
        <div style={{ opacity: footerO, marginTop: 32, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.1)" }} />
          <span style={{ fontFamily, fontSize: 13, color: "rgba(255,255,255,0.3)", letterSpacing: "0.05em" }}>
            By Your Name · Founder of Your Brand
          </span>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.1)" }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
