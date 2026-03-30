import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BG } from "./constants";
import { Scene1 } from "./scenes/Scene1";
import { Scene2 } from "./scenes/Scene2";
import { Scene3 } from "./scenes/Scene3";
import { Scene4 } from "./scenes/Scene4";
import { Scene5 } from "./scenes/Scene5";
import { Scene6 } from "./scenes/Scene6";

// ─── TIMELINE ──────────────────────────────────────────────────────────────
// Scene 1  Hook:     0    → 315  (10.5s, overlap 15f into next)
// Scene 2  Reveal:   285  → 420  (4.5s,  135f)
// Scene 3  Feature:  390  → 765  (12.5s, 375f)
// Scene 4  Pipeline: 735  → 1020 (9.5s,  285f)
// Scene 5  Stats:    990  → 1245 (8.5s,  255f)
// Scene 6  CTA:      1215 → 1500 (9.5s,  285f)
export const VIDEO_DURATION = 1500;

const HAS_NARRATION = true;

const sfx = (from: number, file: string, volume = 0.55) => (
  <Sequence from={from} durationInFrames={90}>
    <Audio src={staticFile(file)} volume={volume} />
  </Sequence>
);

export const MyVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>

      {/* ── NARRATION — per-scene MP3s, each starts 5f after its scene ── */}
      {HAS_NARRATION && (<>
        <Sequence from={5}    durationInFrames={310}><Audio src={staticFile("narration/scene1.mp3")} volume={0.88} /></Sequence>
        <Sequence from={290}  durationInFrames={130}><Audio src={staticFile("narration/scene2.mp3")} volume={0.88} /></Sequence>
        <Sequence from={395}  durationInFrames={370}><Audio src={staticFile("narration/scene3.mp3")} volume={0.88} /></Sequence>
        <Sequence from={740}  durationInFrames={280}><Audio src={staticFile("narration/scene4.mp3")} volume={0.88} /></Sequence>
        <Sequence from={995}  durationInFrames={250}><Audio src={staticFile("narration/scene5.mp3")} volume={0.88} /></Sequence>
        <Sequence from={1220} durationInFrames={280}><Audio src={staticFile("narration/scene6.mp3")} volume={0.88} /></Sequence>
      </>)}

      {/* ── AMBIENT background music (very subtle) ── */}
      {HAS_NARRATION && (
        <Sequence from={0} durationInFrames={VIDEO_DURATION}>
          <Audio src={staticFile("ambient.wav")} volume={0.06} />
        </Sequence>
      )}

      {/* ── SCENE TRANSITIONS ── */}
      {sfx(283,  "chime.wav", 0.45)}
      {sfx(388,  "chime.wav", 0.40)}
      {sfx(733,  "chime.wav", 0.38)}
      {sfx(988,  "chime.wav", 0.35)}
      {sfx(1213, "chime.wav", 0.42)}

      {/* ── SCENE 1 SFX ── */}
      {sfx(8,   "click.wav",  0.40)}
      {sfx(18,  "click.wav",  0.44)}
      {sfx(34,  "click.wav",  0.40)}
      {sfx(83,  "ping.wav",   0.52)}
      {sfx(93,  "ping.wav",   0.50)}
      {sfx(103, "ping.wav",   0.48)}
      {sfx(113, "ping.wav",   0.46)}
      {sfx(123, "ping.wav",   0.44)}
      {sfx(125, "appear.wav", 0.52)}

      {/* ── SCENE 2 SFX ── */}
      {sfx(285, "whoosh.wav",  0.72)}
      {sfx(303, "appear.wav",  0.62)}
      {sfx(316, "click.wav",   0.46)}

      {/* ── SCENE 3 SFX ── */}
      {sfx(392, "appear.wav",  0.60)}
      {sfx(420, "message.wav", 0.58)}
      {sfx(475, "message.wav", 0.56)}
      {sfx(520, "message.wav", 0.56)}
      {sfx(572, "message.wav", 0.54)}
      {sfx(624, "message.wav", 0.54)}
      {sfx(658, "message.wav", 0.50)}
      {sfx(665, "appear.wav",  0.58)}

      {/* ── SCENE 4 SFX ── */}
      {sfx(738, "click.wav",   0.38)}
      {sfx(748, "click.wav",   0.44)}
      {sfx(757, "appear.wav",  0.46)}
      {sfx(771, "appear.wav",  0.44)}
      {sfx(785, "appear.wav",  0.42)}
      {sfx(799, "appear.wav",  0.40)}
      {sfx(840, "swipe.wav",   0.60)}
      {sfx(860, "success.wav", 0.75)}

      {/* ── SCENE 5 SFX ── */}
      {sfx(993,  "click.wav",  0.38)}
      {sfx(1020, "appear.wav", 0.54)}
      {sfx(1038, "appear.wav", 0.52)}
      {sfx(1056, "appear.wav", 0.50)}
      {[0,1,2,3,4,5,6,7,8,9,10,11,12].map((i) =>
        sfx(1030 + i * 10, "tick.wav", 0.28)
      )}

      {/* ── SCENE 6 SFX ── */}
      {sfx(1218, "appear.wav", 0.64)}
      {sfx(1234, "click.wav",  0.50)}
      {sfx(1267, "click.wav",  0.38)}
      {sfx(1286, "appear.wav", 0.60)}
      {sfx(1310, "ping.wav",   0.35)}

      {/* ── SCENES ── */}
      <Sequence from={0}    durationInFrames={315}><Scene1 /></Sequence>
      <Sequence from={285}  durationInFrames={135}><Scene2 /></Sequence>
      <Sequence from={390}  durationInFrames={375}><Scene3 /></Sequence>
      <Sequence from={735}  durationInFrames={285}><Scene4 /></Sequence>
      <Sequence from={990}  durationInFrames={255}><Scene5 /></Sequence>
      <Sequence from={1215} durationInFrames={285}><Scene6 /></Sequence>
    </AbsoluteFill>
  );
};
