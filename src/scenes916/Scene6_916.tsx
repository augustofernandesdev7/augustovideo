import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";
import { PulseRing } from "../components/PulseRing";

// CUSTOMIZE: Replace with your logo SVG
const Logo: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="47" fill="rgba(45,212,160,0.1)" stroke={JADE} strokeWidth="2"/>
    <path d="M68 28 A26 26 0 1 0 68 72 L56 72 A14 14 0 1 1 56 28 Z" fill={JADE}/>
  </svg>
);

// CUSTOMIZE: Your CTA action words — 3 punchy verbs
const WORDS = ["Automate.", "Convert.", "Close."];

// Scene 6 (9:16) — CTA — Mobile optimized
// Larger fonts, larger logo, larger URL badge — optimized for thumb-tap CTAs
export const Scene6_916: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const logoO = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const subO = interpolate(frame, [155, 170], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const subS = spring({ frame: frame - 155, fps, config: { damping: 18, stiffness: 200 } });
  const subY = interpolate(subS, [0, 1], [16, 0]);

  const ratingO = interpolate(frame, [175, 188], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const ratingS = spring({ frame: frame - 175, fps, config: { damping: 14, stiffness: 220 } });
  const ratingY = interpolate(ratingS, [0, 1], [12, 0]);

  const lineW = interpolate(frame, [170, 192], [0, 700], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const urlScale = spring({ frame: frame - 180, fps, config: { damping: 10, stiffness: 200 } });
  const urlO = interpolate(frame, [180, 194], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const urlGlow = 24 + Math.sin(frame * 0.12) * 14;

  const footerO = interpolate(frame, [200, 215], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <FloatingParticles count={28} />
      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 50% 52%, rgba(45,212,160,0.13) 0%, transparent 70%)"
      }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" as const, padding: "0 60px" }}>

        {/* Logo — larger for mobile impact */}
        <div style={{ position: "relative", opacity: logoO, transform: `scale(${logoScale})`, marginBottom: 36 }}>
          <PulseRing startFrame={12} color={JADE} size={300} />
          <PulseRing startFrame={26} color={JADE} size={400} />
          <Logo size={120} />
        </div>

        {/* CUSTOMIZE: CTA words — punch in one by one */}
        <div style={{ display: "flex", gap: 24, marginBottom: 32, flexWrap: "wrap" as const, justifyContent: "center" }}>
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
                  fontFamily, fontSize: 88, fontWeight: 800, lineHeight: 1,
                  color: isLast ? JADE : TEXT_PRIMARY,
                  filter: isLast ? `drop-shadow(0 0 24px ${JADE})` : "none",
                }}>
                  {word}
                </span>
              </div>
            );
          })}
        </div>

        {/* CUSTOMIZE: Subtitle */}
        <div style={{ opacity: subO, transform: `translateY(${subY}px)`, marginBottom: 36 }}>
          <p style={{ fontFamily, fontSize: 28, fontWeight: 400, color: TEXT_MUTED, letterSpacing: "0.02em", lineHeight: 1.6, margin: 0 }}>
            The product your team needs{"\n"}to close more deals.
          </p>
        </div>

        {/* Star rating */}
        <div style={{ opacity: ratingO, transform: `translateY(${ratingY}px)`, marginBottom: 28 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", gap: 4 }}>
              {[0,1,2,3,4].map(s => (
                <svg key={s} width="22" height="22" viewBox="0 0 24 24" fill="#fbbf24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <span style={{ fontFamily, fontSize: 20, fontWeight: 700, color: "#fbbf24" }}>4.9</span>
            <span style={{ fontFamily, fontSize: 18, color: TEXT_MUTED }}>/ 500+ companies</span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: lineW, height: 2, background: `linear-gradient(90deg, transparent, ${JADE}, transparent)`, marginBottom: 36, borderRadius: 1 }} />

        {/* CUSTOMIZE: URL — large and tappable */}
        <div style={{ opacity: urlO, transform: `scale(${urlScale})` }}>
          <div style={{
            background: "rgba(45,212,160,0.08)", border: `1px solid rgba(45,212,160,0.35)`,
            borderRadius: 100, padding: "20px 56px",
            boxShadow: `0 0 ${urlGlow}px rgba(45,212,160,0.35)`,
          }}>
            <span style={{ fontFamily, fontSize: 44, fontWeight: 700, color: "white", letterSpacing: "0.06em" }}>
              yourproduct.com
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ opacity: footerO, marginTop: 36, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 30, height: 1, background: "rgba(255,255,255,0.1)" }} />
          <span style={{ fontFamily, fontSize: 16, color: "rgba(255,255,255,0.3)", letterSpacing: "0.05em" }}>
            By Your Name · Founder
          </span>
          <div style={{ width: 30, height: 1, background: "rgba(255,255,255,0.1)" }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
