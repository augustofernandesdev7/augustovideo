import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, JADE, BG, TEXT_PRIMARY, TEXT_MUTED } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";

const DURATION = 270;
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

// CUSTOMIZE: Simplified pipeline for mobile — fewer columns to fit vertical layout
// Using 3 columns instead of 5 (too many would be unreadable on mobile)
const COLUMNS = [
  {
    name: "Qualified",
    color: "#a78bfa",
    cards: [
      { name: "Carol Davis",    value: "$5,200" },
    ],
  },
  {
    name: "Proposal",
    color: "#fbbf24",
    cards: [
      { name: "Eve Thompson",   value: "$8,400", highlight: true },
    ],
  },
  {
    name: "Closed ✓",
    color: "#34d399",
    cards: [], // EMPTY — Eve slides in
  },
];

const CARD_MOVE_DIST = 276;

// Scene 4 (9:16) — PIPELINE — Mobile optimized
// Shows 3 columns instead of 5, larger text, vertical header
export const Scene4_916: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(frame, [0, 15, DURATION - 15, DURATION], [0, 1, 1, 0], clamp);

  const eyebrowOpacity = interpolate(frame, [8, 22], [0, 1], clamp);
  const titleOpacity = interpolate(frame, [13, 32], [0, 1], clamp);
  const titleY = interpolate(frame, [13, 32], [20, 0], clamp);

  const cardMoveProgress = interpolate(frame, [130, 160], [0, 1], clamp);
  const cardMoveX = cardMoveProgress * CARD_MOVE_DIST;
  const cardGlow = interpolate(frame, [130, 160], [0, 1], clamp);
  const closedFlash = interpolate(frame, [160, 168, 176], [0, 1, 0], clamp);

  const checkScale = spring({
    frame: Math.max(0, frame - 161), fps,
    from: 0, to: 1,
    config: { stiffness: 280, damping: 14, mass: 0.6 },
  });
  const checkOpacity = interpolate(frame, [161, 169], [0, 1], clamp);

  const dealTotal = Math.floor(interpolate(frame, [50, 100], [0, 25900], clamp));
  const dealTotalO = interpolate(frame, [48, 62], [0, 1], clamp);

  const confettiO = interpolate(frame, [159, 163, 210, 220], [0, 1, 1, 0], clamp);

  const colDelays = [22, 36, 50];
  const colSpring = (i: number) =>
    spring({ frame: Math.max(0, frame - colDelays[i]), fps,
      from: 0, to: 1, config: { stiffness: 180, damping: 14, mass: 0.8 } });

  return (
    <AbsoluteFill style={{
      backgroundColor: BG, opacity: sceneOpacity,
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "60px 50px", gap: 36, fontFamily,
    }}>
      <FloatingParticles count={12} />

      <div style={{ position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)`,
        backgroundSize: "80px 80px", pointerEvents: "none",
      }} />

      {/* Pipeline value */}
      <div style={{ opacity: dealTotalO, display: "flex", alignItems: "center", gap: 14, justifyContent: "center", zIndex: 1, flexWrap: "wrap" as const }}>
        <span style={{ fontFamily, fontSize: 22, color: TEXT_MUTED }}>Active pipeline:</span>
        <span style={{ fontFamily, fontSize: 30, fontWeight: 800, color: JADE }}>${dealTotal.toLocaleString("en-US")}</span>
      </div>

      {/* Header */}
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ opacity: eyebrowOpacity, display: "inline-flex", alignItems: "center", gap: 8,
          backgroundColor: "rgba(45,212,160,0.06)", border: "1px solid rgba(45,212,160,0.25)",
          borderRadius: 999, padding: "6px 18px", marginBottom: 16,
        }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: JADE, letterSpacing: "0.2em", textTransform: "uppercase" as const }}>
            Sales Pipeline
          </span>
        </div>
        <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`,
          fontSize: 72, fontWeight: 800, color: TEXT_PRIMARY, letterSpacing: "-2px", lineHeight: 1.1 }}>
          Visualize your funnel{"\n"}
          <span style={{ color: JADE }}>in real time.</span>
        </div>
      </div>

      {/* Kanban board — 3 columns for mobile */}
      <div style={{ display: "flex", gap: 16, zIndex: 1, alignItems: "flex-start", width: "100%" }}>
        {COLUMNS.map((col, colIdx) => {
          const cs = colSpring(colIdx);
          const isClosedCol = colIdx === 2;
          return (
            <div key={colIdx} style={{
              opacity: cs, transform: `translateY(${(1 - cs) * 36}px)`,
              flex: 1, display: "flex", flexDirection: "column", gap: 8,
              backgroundColor: isClosedCol ? `rgba(52,211,153,${0.04 + closedFlash * 0.12})` : "rgba(255,255,255,0.02)",
              border: isClosedCol ? `1px solid rgba(52,211,153,${0.12 + closedFlash * 0.40})` : "1px solid rgba(255,255,255,0.05)",
              borderRadius: 18, padding: 14,
              boxShadow: isClosedCol && closedFlash > 0 ? `0 0 ${24 * closedFlash}px rgba(52,211,153,0.35)` : "none",
              transition: "none",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 20, fontWeight: 600, color: TEXT_MUTED, letterSpacing: "0.04em" }}>{col.name}</span>
                <div style={{ width: 26, height: 26, borderRadius: "50%",
                  backgroundColor: `${col.color}22`, border: `1px solid ${col.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700, color: col.color }}>
                  {col.cards.length}
                </div>
              </div>

              {col.cards.map((card, cardIdx) => {
                const cardDelay = colDelays[colIdx] + 8 + cardIdx * 12;
                const cardOpacity = interpolate(frame, [cardDelay, cardDelay + 14], [0, 1], clamp);
                const cardDropY = interpolate(frame, [cardDelay, cardDelay + 14], [18, 0], clamp);
                const isHighlight = (card as { highlight?: boolean }).highlight;
                const moveX = isHighlight ? cardMoveX : 0;
                const glowIntensity = isHighlight ? cardGlow : 0;
                const initials = card.name.split(" ").map((w) => w[0]).join("");

                return (
                  <div key={cardIdx} style={{
                    opacity: cardOpacity,
                    transform: `translateY(${cardDropY}px) translateX(${moveX}px)`,
                    backgroundColor: glowIntensity > 0 ? `rgba(45,212,160,0.10)` : "rgba(255,255,255,0.055)",
                    border: `1px solid ${glowIntensity > 0 ? JADE : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 14, padding: "12px 14px",
                    display: "flex", alignItems: "center", gap: 12,
                    boxShadow: glowIntensity > 0 ? `0 0 ${20 * glowIntensity}px rgba(45,212,160,0.5)` : "none",
                    position: "relative" as const,
                  }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%",
                      backgroundColor: `${col.color}22`, border: `1px solid ${col.color}44`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, fontWeight: 700, color: col.color, flexShrink: 0 }}>
                      {initials}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 17, color: TEXT_PRIMARY, fontWeight: 500,
                        whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>
                        {card.name}
                      </div>
                      <div style={{ fontSize: 15, color: glowIntensity > 0 ? JADE : TEXT_MUTED,
                        fontWeight: glowIntensity > 0 ? 600 : 400 }}>
                        {card.value}
                      </div>
                    </div>
                    {isHighlight && (
                      <div style={{ opacity: checkOpacity, transform: `scale(${checkScale})`,
                        display: "flex", alignItems: "center", gap: 4,
                        backgroundColor: `rgba(45,212,160,0.15)`, border: `1px solid ${JADE}`,
                        borderRadius: 8, padding: "4px 10px" }}>
                        <span style={{ fontSize: 13, color: JADE, fontWeight: 700 }}>✓</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {confettiO > 0 && (
        <div style={{ position: "absolute", right: "20%", top: "55%", pointerEvents: "none", zIndex: 10 }}>
          {[0,1,2,3,4,5,6,7].map(j => {
            const angle = (j / 8) * Math.PI * 2;
            const dist = interpolate(frame, [160, 210], [0, 70], clamp);
            const pO = interpolate(frame, [160, 170, 200, 215], [0, 1, 1, 0], clamp);
            const colors = [JADE, "#22d3ee", "#818cf8", "#fbbf24"];
            return (
              <div key={j} style={{
                position: "absolute", width: 8, height: 8, borderRadius: "50%",
                background: colors[j % colors.length],
                transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - dist * 0.3}px)`,
                opacity: pO, boxShadow: `0 0 6px ${colors[j % colors.length]}`,
              }} />
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};
