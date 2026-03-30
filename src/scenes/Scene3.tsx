import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, JADE, TEXT_PRIMARY, TEXT_MUTED, fontFamily } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";

// CUSTOMIZE: Replace these messages with your actual feature demo conversation
// Pattern: alternate between "lead" (customer/user) and "ai" (your product)
// delay = local frame when each message appears
const MESSAGES = [
  { from: "lead", text: "Hi! I saw your ad, can you tell me more?", delay: 30 },
  { from: "ai",   text: "Of course! Your Brand automates your entire customer engagement. What's your industry?", delay: 85 },
  { from: "lead", text: "I run an agency with 12 employees.", delay: 128 },
  { from: "ai",   text: "Perfect! For agencies we have team collaboration features. Want a free demo?", delay: 178 },
  { from: "lead", text: "Yes! What's the price?", delay: 228 },
  { from: "ai",   text: "Plans starting at $97/month. Want me to send you the link now?", delay: 260 },
];

const TypingIndicator: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 5, alignItems: "center", padding: "10px 14px",
      background: "rgba(255,255,255,0.06)", borderRadius: "4px 18px 18px 18px", alignSelf: "flex-start"
    }}>
      {[0,1,2].map(i => {
        const dy = Math.sin((frame * 0.38) + i * 1.1) * 4;
        return <div key={i} style={{ width: 7, height: 7, borderRadius: "50%",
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
        marginBottom: 8,
      }}>
        <div style={{
          maxWidth: "82%",
          background: isAI ? "rgba(255,255,255,0.07)" : `rgba(45,212,160,0.18)`,
          border: `1px solid ${isAI ? "rgba(255,255,255,0.08)" : "rgba(45,212,160,0.3)"}`,
          borderRadius: isAI ? "4px 18px 18px 18px" : "18px 4px 18px 18px",
          padding: "10px 14px",
        }}>
          <span style={{ fontFamily, fontSize: 14, color: TEXT_PRIMARY, lineHeight: 1.45 }}>
            {msg.text}
          </span>
          <div style={{ marginTop: 4, textAlign: "right" as const }}>
            {/* CUSTOMIZE: Change "Your Brand AI" to your product name */}
            <span style={{ fontFamily, fontSize: 10, color: TEXT_MUTED }}>
              {isAI ? "Your Brand AI ✓✓" : "You"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

// Scene 3 — FEATURE (Key Feature Demo)
// Duration: 375f (12.5s) — starts at absolute f390
// Narration: starts at absolute f395 (scene-relative f5)
// Visual sync:
//   f0   → eyebrow badge, title, description fade in
//   f8   → phone mockup slides up
//   f35  → response timer counts up
//   f272 → speed badge pops in
// Chat messages appear at their individual delays (30, 85, 128, 178, 228, 260)
export const Scene3: React.FC = () => {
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
  const descO = interpolate(frame, [18, 35], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const phoneS = spring({ frame: frame - 8, fps, config: { damping: 18, stiffness: 160 } });
  const phoneY = interpolate(phoneS, [0, 1], [28, 0]);
  const phoneO = interpolate(frame, [8, 28], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  const badgeScale = spring({ frame: frame - 272, fps, config: { damping: 12, stiffness: 200 } });
  const badgeO = interpolate(frame, [272, 285], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });

  // CUSTOMIZE: Change the timer target (2.1 = 2.1 seconds response time)
  const timerValue = interpolate(frame, [35, 78], [0, 2.1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const timerO = interpolate(frame, [33, 46], [0, 1], { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const });
  const timerS = spring({ frame: frame - 33, fps, config: { damping: 14, stiffness: 220 } });
  const timerY = interpolate(timerS, [0, 1], [12, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      <FloatingParticles count={18} />
      <div style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 50% at 30% 50%, rgba(45,212,160,0.07) 0%, transparent 65%)"
      }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "row", alignItems: "center", padding: "0 90px", gap: 72 }}>

        {/* LEFT: copy */}
        <div style={{ flex: 1 }}>
          {/* CUSTOMIZE: Eyebrow badge text */}
          <div style={{ opacity: eyeO, display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(45,212,160,0.08)", border: `1px solid rgba(45,212,160,0.22)`,
            borderRadius: 100, padding: "7px 18px", marginBottom: 22
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: JADE,
              boxShadow: `0 0 8px ${JADE}`
            }} />
            <span style={{ fontFamily, fontSize: 12, fontWeight: 700, color: JADE, letterSpacing: "0.18em", textTransform: "uppercase" as const }}>
              Key Feature
            </span>
          </div>

          {/* CUSTOMIZE: Feature headline — what does it do? */}
          <div style={{ opacity: titleO, transform: `translateY(${titleY}px)`, marginBottom: 20 }}>
            <h2 style={{ fontFamily, fontSize: 62, fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
              <span style={{ color: TEXT_PRIMARY }}>Responding in{"\n"}</span>
              <span style={{ color: JADE }}>seconds.</span>
            </h2>
          </div>

          {/* CUSTOMIZE: Feature description — 2-3 lines */}
          <div style={{ opacity: descO, marginBottom: 32 }}>
            <p style={{ fontFamily, fontSize: 19, fontWeight: 400, color: TEXT_MUTED, lineHeight: 1.6, margin: 0 }}>
              Our AI qualifies, argues and closes<br/>the lead — non-stop, 24/7.
            </p>
          </div>

          {/* Response timer counter */}
          <div style={{ opacity: timerO, transform: `translateY(${timerY}px)`, marginBottom: 16 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(45,212,160,0.06)", border: "1px solid rgba(45,212,160,0.2)",
              borderRadius: 12, padding: "8px 16px" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22d3ee",
                boxShadow: "0 0 6px #22d3ee" }} />
              <span style={{ fontFamily, fontSize: 15, color: TEXT_MUTED }}>Response time:</span>
              <span style={{ fontFamily, fontSize: 18, fontWeight: 800, color: "#22d3ee" }}>
                {timerValue.toFixed(1)}s
              </span>
            </div>
          </div>

          {/* CUSTOMIZE: Speed/performance badge */}
          <div style={{ opacity: badgeO, transform: `scale(${badgeScale})` }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: "rgba(45,212,160,0.1)", border: `1px solid rgba(45,212,160,0.3)`,
              borderRadius: 100, padding: "12px 22px",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill={JADE}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              <span style={{ fontFamily, fontSize: 18, fontWeight: 700, color: JADE }}>Avg response: 2.1s</span>
            </div>
          </div>
        </div>

        {/* RIGHT: phone mockup with chat interface */}
        <div style={{ opacity: phoneO, transform: `translateY(${phoneY}px)` }}>
          <div style={{
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 44, padding: 3,
            boxShadow: `0 0 60px rgba(45,212,160,0.15), 0 32px 64px rgba(0,0,0,0.6)`,
          }}>
            <div style={{ background: "#0a0f1a", borderRadius: 42, overflow: "hidden", width: 400, height: 720 }}>
              {/* CUSTOMIZE: Phone header — your product name and color */}
              <div style={{ background: `linear-gradient(135deg, #075e54, #0a8a6e)`, padding: "14px 16px",
                display: "flex", alignItems: "center", gap: 12,
                boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M19 12H5M12 5l-7 7 7 7"/>
                </svg>
                <div style={{ width: 38, height: 38, borderRadius: "50%",
                  background: `rgba(45,212,160,0.2)`, border: `1.5px solid ${JADE}`,
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  {/* CUSTOMIZE: Your brand initial */}
                  <span style={{ fontFamily, fontSize: 16, fontWeight: 800, color: JADE }}>A</span>
                </div>
                <div>
                  {/* CUSTOMIZE: Your AI assistant name */}
                  <div style={{ fontFamily, fontSize: 15, fontWeight: 600, color: "white" }}>Your Brand AI</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80" }}/>
                    <span style={{ fontFamily, fontSize: 11, color: "rgba(255,255,255,0.7)" }}>Online now</span>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div style={{ padding: "16px 12px", background: "#0f1923", flex: 1, display: "flex", flexDirection: "column", gap: 4, overflowY: "hidden" as const }}>
                {MESSAGES.map((msg, i) => <Bubble key={i} msg={msg} />)}
              </div>
            </div>
          </div>
        </div>

      </AbsoluteFill>
    </AbsoluteFill>
  );
};
