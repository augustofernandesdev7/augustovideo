import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, JADE, BG, TEXT_PRIMARY, TEXT_MUTED } from "../constants";
import { FloatingParticles } from "../components/FloatingParticles";

const DURATION = 270;
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

// CUSTOMIZE: Replace columns and cards with your actual pipeline stages
// IMPORTANT: The last column (destination) must have cards: [] — the highlighted card slides INTO it
// The card with highlight: true will animate from its column to the next one
const COLUMNS = [
  {
    name: "New Lead",
    color: "#6b7280",
    cards: [
      { name: "Alice Johnson",  value: "$2,100" },
      { name: "Bob Martin",     value: "$3,400" },
    ],
  },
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
      { name: "David Wilson",   value: "$6,800" },
    ],
  },
  {
    name: "Negotiation",
    color: "#60a5fa",
    cards: [
      // CUSTOMIZE: This is the card that moves — change name and value
      { name: "Eve Thompson",   value: "$8,400", highlight: true },
    ],
  },
  {
    // CUSTOMIZE: This is the destination column — keep cards: [] so the card slides in
    name: "Closed ✓",
    color: "#34d399",
    cards: [], // EMPTY — Eve Thompson will slide in here
  },
];

// Distance = column width (260px) + gap (16px)
const CARD_MOVE_DIST = 276;

// Scene 4 — PIPELINE (Process/Funnel Visualization)
// Duration: 285f (9.5s) — starts at absolute f735
// Narration: starts at absolute f740 (scene-relative f5)
// Visual sync:
//   f0   → scene fades in
//   f8   → eyebrow label appears
//   f13  → title slides up
//   f22-78 → columns appear staggered (one per 14f)
//   f50  → deal total counter starts
//   f130 → highlighted card starts moving to destination column
//   f160 → destination column flashes green, ✓ badge appears
//   f160 → confetti burst
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneOpacity = interpolate(frame, [0, 15, DURATION - 15, DURATION], [0, 1, 1, 0], clamp);

  // Header
  const eyebrowOpacity = interpolate(frame, [8, 22], [0, 1], clamp);
  const titleOpacity = interpolate(frame, [13, 32], [0, 1], clamp);
  const titleY = interpolate(frame, [13, 32], [20, 0], clamp);

  // Card move: local frames 130-160
  const cardMoveProgress = interpolate(frame, [130, 160], [0, 1], clamp);
  const cardMoveX = cardMoveProgress * CARD_MOVE_DIST;

  // Card glow during movement
  const cardGlow = interpolate(frame, [130, 160], [0, 1], clamp);

  // Destination column flash: frames 161-176
  const closedFlash = interpolate(frame, [160, 168, 176], [0, 1, 0], clamp);

  // ✓ badge spring: frame 161
  const checkScale = spring({
    frame: Math.max(0, frame - 161),
    fps,
    from: 0,
    to: 1,
    config: { stiffness: 280, damping: 14, mass: 0.6 },
  });
  const checkOpacity = interpolate(frame, [161, 169], [0, 1], clamp);

  // CUSTOMIZE: Change the pipeline total value
  const dealTotal = Math.floor(interpolate(frame, [50, 100], [0, 25900], clamp));
  const dealTotalO = interpolate(frame, [48, 62], [0, 1], clamp);

  // Confetti
  const confettiO = interpolate(frame, [159, 163, 210, 220], [0, 1, 1, 0], clamp);

  // Column spring stagger
  const colDelays = [22, 36, 50, 64, 78];
  const colSpring = (i: number) =>
    spring({
      frame: Math.max(0, frame - colDelays[i]),
      fps,
      from: 0,
      to: 1,
      config: { stiffness: 180, damping: 14, mass: 0.8 },
    });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        opacity: sceneOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 80px",
        gap: 40,
        fontFamily,
      }}
    >
      <FloatingParticles count={16} />

      {/* Grid lines background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)
          `,
          backgroundSize: "90px 90px",
          pointerEvents: "none",
        }}
      />

      {/* CUSTOMIZE: Pipeline header — change currency/metric */}
      <div style={{ opacity: dealTotalO, display: "flex", alignItems: "center", gap: 12, justifyContent: "center", zIndex: 1 }}>
        <span style={{ fontFamily, fontSize: 18, color: TEXT_MUTED }}>Active pipeline:</span>
        <span style={{ fontFamily, fontSize: 26, fontWeight: 800, color: JADE }}>
          ${dealTotal.toLocaleString("en-US")}
        </span>
        <div style={{ background: "rgba(45,212,160,0.1)", border: "1px solid rgba(45,212,160,0.3)",
          borderRadius: 100, padding: "3px 10px" }}>
          {/* CUSTOMIZE: Growth percentage vs previous period */}
          <span style={{ fontFamily, fontSize: 12, color: JADE, fontWeight: 600 }}>+18% vs last month</span>
        </div>
      </div>

      {/* Header */}
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div
          style={{
            opacity: eyebrowOpacity,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: "rgba(45,212,160,0.06)",
            border: "1px solid rgba(45,212,160,0.25)",
            borderRadius: 999,
            padding: "5px 16px",
            marginBottom: 14,
          }}
        >
          {/* CUSTOMIZE: Pipeline eyebrow label */}
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: JADE,
              letterSpacing: "0.2em",
              textTransform: "uppercase" as const,
            }}
          >
            Sales Pipeline
          </span>
        </div>
        {/* CUSTOMIZE: Pipeline headline */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            fontSize: 66,
            fontWeight: 800,
            color: TEXT_PRIMARY,
            letterSpacing: "-2px",
            lineHeight: 1.1,
          }}
        >
          Visualize your funnel{"\n"}
          <span style={{ color: JADE }}>in real time.</span>
        </div>
      </div>

      {/* Kanban board */}
      <div
        style={{
          display: "flex",
          gap: 16,
          zIndex: 1,
          alignItems: "flex-start",
        }}
      >
        {COLUMNS.map((col, colIdx) => {
          const cs = colSpring(colIdx);
          const isClosedCol = colIdx === 4;
          return (
            <div
              key={colIdx}
              style={{
                opacity: cs,
                transform: `translateY(${(1 - cs) * 36}px)`,
                width: 260,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                backgroundColor: isClosedCol
                  ? `rgba(52,211,153,${0.04 + closedFlash * 0.12})`
                  : "rgba(255,255,255,0.02)",
                border: isClosedCol
                  ? `1px solid rgba(52,211,153,${0.12 + closedFlash * 0.40})`
                  : "1px solid rgba(255,255,255,0.05)",
                borderRadius: 16,
                padding: 12,
                boxShadow: isClosedCol && closedFlash > 0
                  ? `0 0 ${24 * closedFlash}px rgba(52,211,153,0.35)`
                  : "none",
                transition: "none",
              }}
            >
              {/* Column header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 18, fontWeight: 600, color: TEXT_MUTED, letterSpacing: "0.04em" }}>
                  {col.name}
                </span>
                <div
                  style={{
                    width: 22, height: 22, borderRadius: "50%",
                    backgroundColor: `${col.color}22`,
                    border: `1px solid ${col.color}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 700, color: col.color,
                  }}
                >
                  {col.cards.length}
                </div>
              </div>

              {/* Cards */}
              {col.cards.map((card, cardIdx) => {
                const cardDelay = colDelays[colIdx] + 8 + cardIdx * 12;
                const cardOpacity = interpolate(frame, [cardDelay, cardDelay + 14], [0, 1], clamp);
                const cardDropY = interpolate(frame, [cardDelay, cardDelay + 14], [18, 0], clamp);

                const isHighlight = (card as { highlight?: boolean }).highlight;
                const moveX = isHighlight ? cardMoveX : 0;
                const glowIntensity = isHighlight ? cardGlow : 0;

                const initials = card.name.split(" ").map((w) => w[0]).join("");

                return (
                  <div
                    key={cardIdx}
                    style={{
                      opacity: cardOpacity,
                      transform: `translateY(${cardDropY}px) translateX(${moveX}px)`,
                      backgroundColor: glowIntensity > 0 ? `rgba(45,212,160,0.10)` : "rgba(255,255,255,0.055)",
                      border: `1px solid ${glowIntensity > 0 ? JADE : "rgba(255,255,255,0.08)"}`,
                      borderRadius: 12,
                      padding: "10px 12px",
                      display: "flex", alignItems: "center", gap: 10,
                      boxShadow: glowIntensity > 0 ? `0 0 ${20 * glowIntensity}px rgba(45,212,160,0.5)` : "none",
                      position: "relative" as const,
                    }}
                  >
                    {/* Avatar */}
                    <div
                      style={{
                        width: 30, height: 30, borderRadius: "50%",
                        backgroundColor: `${col.color}22`,
                        border: `1px solid ${col.color}44`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700, color: col.color, flexShrink: 0,
                      }}
                    >
                      {initials}
                    </div>

                    {/* Name + value */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 15, color: TEXT_PRIMARY, fontWeight: 500,
                        whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>
                        {card.name}
                      </div>
                      <div style={{ fontSize: 13, color: glowIntensity > 0 ? JADE : TEXT_MUTED,
                        fontWeight: glowIntensity > 0 ? 600 : 400 }}>
                        {card.value}
                      </div>
                    </div>

                    {/* ✓ Closed badge */}
                    {isHighlight && (
                      <div
                        style={{
                          opacity: checkOpacity,
                          transform: `scale(${checkScale})`,
                          display: "flex", alignItems: "center", gap: 4,
                          backgroundColor: `rgba(45,212,160,0.15)`,
                          border: `1px solid ${JADE}`,
                          borderRadius: 8,
                          padding: "3px 8px",
                        }}
                      >
                        {/* CUSTOMIZE: Change "✓ Closed!" to match your stage name */}
                        <span style={{ fontSize: 11, color: JADE, fontWeight: 700 }}>✓ Closed!</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Confetti burst when card reaches destination */}
      {confettiO > 0 && (
        <div style={{ position: "absolute", right: 80 + 130, top: "50%", pointerEvents: "none", zIndex: 10 }}>
          {[0,1,2,3,4,5,6,7].map(j => {
            const angle = (j / 8) * Math.PI * 2;
            const dist = interpolate(frame, [160, 210], [0, 80], clamp);
            const pO = interpolate(frame, [160, 170, 200, 215], [0, 1, 1, 0], clamp);
            const px = Math.cos(angle) * dist;
            const py = Math.sin(angle) * dist - dist * 0.3;
            const colors = [JADE, "#22d3ee", "#818cf8", "#fbbf24"];
            return (
              <div key={j} style={{
                position: "absolute", width: 8, height: 8, borderRadius: "50%",
                background: colors[j % colors.length],
                transform: `translate(${px}px, ${py}px)`,
                opacity: pO,
                boxShadow: `0 0 6px ${colors[j % colors.length]}`,
              }} />
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};
