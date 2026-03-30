import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";

// CUSTOMIZE: Shorter messages for mobile (fit in vertical layout)
const MESSAGES = [
  { from: "lead", text: "Hi! Can you tell me more?", delay: 30 },
  { from: "ai",   text: "Of course! What's your industry?", delay: 85 },
  { from: "lead", text: "I run a digital agency.", delay: 128 },
  { from: "ai",   text: "Perfect! Want a free demo?", delay: 178 },
  { from: "lead", text: "Yes! What's the price?", delay: 228 },
  { from: "ai",   text: "From $97/month. Link now?", delay: 260 },
];

const TypingIndicator: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center", padding: "12px 16px",
      background: "rgba(255,255,255,0.06)", borderRadius: "4px 20px 20px 20px", alignSelf: "flex-start"
    }}>
      {[0,1,2].map(i => {
        const dy = Math.sin((frame * 0.38) + i * 1.1) * 4;
        return <div key={i} style={{ width: 8, height: 8, borderRadius: "50%",
          background: TEXT_MUTED, transform: `translateY(${dy}px)` }} />;
      })}
    </div>
  );
};

const Bubble: React.FC<{ msg: typeof MESSAGES[0] }> = ({ msg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isAI = msg.from === "ai";
  const d = msg.delay;
  const sc = spring({ frame: frame - d, fps, config: { damping: 16, stiffness: 220 } });
  const scaleVal = interpolate(sc, [0, 1], [0.82, 1]);
  const op = interpolate(frame, [d, d + 10], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const showTyping = isAI && frame >= d - 10 && frame < d;

  return (
    <>
      {showTyping && <TypingIndicator />}
      <div style={{
        opacity: op, transform: `scale(${scaleVal})`,
        transformOrigin: isAI ? "left bottom" : "right bottom",
        display: "flex", justifyContent: isAI ? "flex-start" : "flex-end",
        marginBottom: 10,
      }}>
        <div style={{
          maxWidth: "88%",
          background: isAI ? "rgba(255,255,255,0.07)" : `rgba(45,212,160,0.18)`,
          border: `1px solid ${isAI ? "rgba(255,255,255,0.08)" : "rgba(45,212,160,0.3)"}`,
          borderRadius: isAI ? "4px 20px 20px 20px" : "20px 4px 20px 20px",
          padding: "12px 18px",
        }}>
          <span style={{ fontFamily, fontSize: 20, color: TEXT_PRIMARY, lineHeight: 1.45 }}>
            {msg.text}
          </span>
        </div>
      </div>
    </>
  );
};

// Scene 3 (9:16) — FEATURE — Mobile optimized
// Vertical layout: copy on top, phone mockup below
export const Scene3_916: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const SCENE_DUR = 360;
  const sceneOpacity = interpolate(frame, [SCENE_DUR - 15, SCENE_DUR], [1, 0], {
    extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const,
  });

  const eyeO = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const titleS = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const titleY = interpolate(titleS, [0, 1], [30, 0]);
  const titleO = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const phoneS = spring({ frame: frame - 8, fps, config: { damping: 18, stiffness: 160 } });
  const phoneY = interpolate(phoneS, [0, 1], [28, 0]);
  const phoneO = interpolate(frame, [8, 28], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const badgeScale = spring({ frame: frame - 272, fps, config: { damping: 12, stiffness: 200 } });
  const badgeO = interpolate(frame, [272, 285], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      <FloatingParticles count={14} />
      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 45% at 50% 30%, rgba(45,212,160,0.07) 0%, transparent 65%)"
      }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 60px 60px", gap: 48 }}>

        {/* TOP: copy */}
        <div style={{ width: "100%", textAlign: "center" as const }}>
          <div style={{ opacity: eyeO, display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(45,212,160,0.08)", border: `1px solid rgba(45,212,160,0.22)`,
            borderRadius: 100, padding: "8px 22px", marginBottom: 28
          }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: JADE, boxShadow: `0 0 8px ${JADE}` }} />
            {/* CUSTOMIZE: Feature badge */}
            <span style={{ fontFamily, fontSize: 16, fontWeight: 700, color: JADE, letterSpacing: "0.18em", textTransform: "uppercase" as const }}>
              Key Feature
            </span>
          </div>

          {/* CUSTOMIZE: Feature headline */}
          <div style={{ opacity: titleO, transform: `translateY(${titleY}px)`, marginBottom: 24 }}>
            <h2 style={{ fontFamily, fontSize: 80, fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
              <span style={{ color: TEXT_PRIMARY }}>Responding in{"\n"}</span>
              <span style={{ color: JADE }}>seconds.</span>
            </h2>
          </div>

          {/* Speed badge */}
          <div style={{ opacity: badgeO, transform: `scale(${badgeScale})`, display: "flex", justifyContent: "center" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: "rgba(45,212,160,0.1)", border: `1px solid rgba(45,212,160,0.3)`,
              borderRadius: 100, padding: "14px 28px",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill={JADE}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              <span style={{ fontFamily, fontSize: 22, fontWeight: 700, color: JADE }}>Avg response: 2.1s</span>
            </div>
          </div>
        </div>

        {/* BOTTOM: phone mockup — smaller to fit vertical space */}
        <div style={{ opacity: phoneO, transform: `translateY(${phoneY}px)`, flex: 1 }}>
          <div style={{
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 36, padding: 3,
            boxShadow: `0 0 60px rgba(45,212,160,0.15), 0 32px 64px rgba(0,0,0,0.6)`,
          }}>
            <div style={{ background: "#0a0f1a", borderRadius: 34, overflow: "hidden", width: 480, height: 640 }}>
              {/* CUSTOMIZE: Phone header */}
              <div style={{ background: `linear-gradient(135deg, #075e54, #0a8a6e)`, padding: "16px 18px",
                display: "flex", alignItems: "center", gap: 14,
                boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
              }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%",
                  background: `rgba(45,212,160,0.2)`, border: `1.5px solid ${JADE}`,
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <span style={{ fontFamily, fontSize: 20, fontWeight: 800, color: JADE }}>A</span>
                </div>
                <div>
                  <div style={{ fontFamily, fontSize: 18, fontWeight: 600, color: "white" }}>Your Brand AI</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80" }}/>
                    <span style={{ fontFamily, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Online now</span>
                  </div>
                </div>
              </div>
              {/* Messages */}
              <div style={{ padding: "18px 14px", background: "#0f1923", flex: 1, display: "flex", flexDirection: "column", gap: 4, overflowY: "hidden" as const }}>
                {MESSAGES.map((msg, i) => <Bubble key={i} msg={msg} />)}
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
