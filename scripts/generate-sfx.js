/**
 * generate-sfx.js
 * Gera 10 efeitos sonoros + 1 ambient pad em WAV puro — síntese PCM16 premium.
 * Uso: node scripts/generate-sfx.js
 */

const fs = require("fs");
const path = require("path");

const SR = 24000; // 24kHz for efficiency
const OUT = path.join(__dirname, "..", "public");

const sin = (f, t) => Math.sin(2 * Math.PI * f * t);
const samples = (dur) => Math.floor(SR * dur);

// ─── WAV writer ───────────────────────────────────────────────────────────────
function writeWav(filename, samplesArr) {
  const n = samplesArr.length;
  const buf = Buffer.alloc(44 + n * 2);

  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);   // PCM
  buf.writeUInt16LE(1, 22);   // mono
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);

  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, samplesArr[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }

  fs.writeFileSync(path.join(OUT, filename), buf);
  const kb = ((44 + n * 2) / 1024).toFixed(1);
  console.log(`  OK  ${filename.padEnd(22)} ${kb} KB`);
}

// ─── 1. PING — Triple ascending chime, musical WhatsApp-like ─────────────────
// 3 notes: 880Hz, 1047Hz, 1319Hz. Each 0.35s, soft attack, exp decay. Total 1.05s
function ping() {
  const noteFreqs = [880, 1047, 1319];
  const noteDur = 0.35;
  const noteN = samples(noteDur);
  const totalN = noteN * 3;
  const s = new Float64Array(totalN);
  const attack = 0.01;

  noteFreqs.forEach((freq, idx) => {
    const offset = idx * noteN;
    for (let i = 0; i < noteN; i++) {
      const t = i / SR;
      const atk = t < attack ? t / attack : 1;
      const env = Math.exp(-t * 8);
      s[offset + i] = sin(freq, t) * env * atk * 0.72;
    }
  });

  return Array.from(s);
}

// ─── 2. CLICK — ASMR crisp mechanical click ──────────────────────────────────
// 1200Hz + 1800Hz harmonic, 0.06s, sharp attack 0.002s, fast exp decay(-60)
function click() {
  const dur = 0.06;
  const n = samples(dur);
  const attack = 0.002;
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const atk = t < attack ? t / attack : 1;
    const env = Math.exp(-t * 60);
    return (sin(1200, t) * 0.65 + sin(1800, t) * 0.35) * env * atk * 0.70;
  });
}

// ─── 3. APPEAR — Rising reveal bloom ─────────────────────────────────────────
// Sweep 440Hz to 1760Hz over 0.55s, plus harmonic 2x and 0.3x amplitude
// Soft attack 0.02s, exp(-5) tail
function appear() {
  const dur = 0.55;
  const n = samples(dur);
  const attack = 0.02;
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const atk = t < attack ? t / attack : 1;
    const env = Math.exp(-t * 5);
    const freq = 440 * Math.pow(2, (t / dur) * 2);
    return (sin(freq, t) * 1.0 + sin(freq * 2, t) * 0.3) * env * atk * 0.60;
  });
}

// ─── 4. WHOOSH — Cinematic transition swoosh ─────────────────────────────────
// Band-limited noise using 8 deterministic sin frequencies with doppler pitch drop
// Seeded freqs: [800,1100,1400,1900,2300,2800,3200,3800]
// Amplitude envelope: peaks at 0.1s, decays to 0 by 0.7s. Pitch drop: (1 - t*0.4)
function whoosh() {
  const dur = 0.7;
  const n = samples(dur);
  const freqs = [800, 1100, 1400, 1900, 2300, 2800, 3200, 3800];
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const env = t < 0.1
      ? (t / 0.1)
      : Math.exp(-(t - 0.1) * 5.5);
    const pitchMul = 1 - t * 0.4;
    let sig = 0;
    for (const f of freqs) {
      sig += sin(f * pitchMul, t);
    }
    sig /= freqs.length;
    return sig * env * 0.75;
  });
}

// ─── 5. SUCCESS — C Major chord arpeggio (triumphant!) ───────────────────────
// Notes: 523Hz(C5), 659Hz(E5), 784Hz(G5), 1047Hz(C6). Each enters 0.07s apart, plays 0.5s
function success() {
  const notes = [523, 659, 784, 1047];
  const gap = 0.07;
  const noteDur = 0.5;
  const totalDur = noteDur + gap * 3; // 0.71s
  const n = samples(totalDur);
  const s = new Float64Array(n);

  notes.forEach((freq, idx) => {
    const start = Math.floor(idx * gap * SR);
    const noteN = Math.floor(noteDur * SR);
    for (let i = 0; i < noteN && start + i < n; i++) {
      const t = i / SR;
      const env = Math.exp(-t * 4);
      s[start + i] += sin(freq, t) * env * 0.55;
    }
  });

  return Array.from(s);
}

// ─── 6. TICK — Ultra-precise mechanical tick ─────────────────────────────────
// 2500Hz + 5000Hz harmonic, 0.04s, instantaneous attack, exp(-80) decay
function tick() {
  const dur = 0.04;
  const n = samples(dur);
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const env = Math.exp(-t * 80);
    return (sin(2500, t) * 0.65 + sin(5000, t) * 0.35) * env * 0.42;
  });
}

// ─── 7. SWIPE — Card momentum slide ──────────────────────────────────────────
// Descending frequency: 1200Hz → 400Hz over 0.45s via 1200/(1+t*3), soft start, natural fade
function swipe() {
  const dur = 0.45;
  const n = samples(dur);
  const attack = 0.018;
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const p = t / dur;
    const atk = t < attack ? t / attack : 1;
    const env = Math.sin(Math.PI * p) * 0.85;
    const freq = 1200 / (1 + t * 3);
    return sin(freq, t) * env * atk * 0.58;
  });
}

// ─── 8. MESSAGE — Premium chat notification ──────────────────────────────────
// Two ascending tones: 880Hz (0.18s) then 1109Hz (0.18s), total 0.36s
// Each with soft attack 0.005s and exp(-12) decay
function message() {
  const tone1Freq = 880;
  const tone2Freq = 1109;
  const toneDur = 0.18;
  const toneN = samples(toneDur);
  const totalN = toneN * 2;
  const s = new Float64Array(totalN);
  const attack = 0.005;

  [[tone1Freq, 0], [tone2Freq, toneN]].forEach(([freq, offset]) => {
    for (let i = 0; i < toneN; i++) {
      const t = i / SR;
      const atk = t < attack ? t / attack : 1;
      const env = Math.exp(-t * 12);
      s[offset + i] = sin(freq, t) * env * atk * 0.74;
    }
  });

  return Array.from(s);
}

// ─── 9. CHIME — Scene transition bell ────────────────────────────────────────
// Pure bell: 523Hz + 1047Hz(0.5x) + 1568Hz(0.25x) + 2093Hz(0.1x)
// 0.8s total, attack 0.008s, exp(-3) decay
function chime() {
  const dur = 0.8;
  const n = samples(dur);
  const attack = 0.008;
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const atk = t < attack ? t / attack : 1;
    const env = Math.exp(-t * 3);
    const sig = sin(523, t) * 1.0
              + sin(1047, t) * 0.5
              + sin(1568, t) * 0.25
              + sin(2093, t) * 0.1;
    return sig * env * atk * 0.55;
  });
}

// ─── 10. AMBIENT — Background music loop (50 seconds) ────────────────────────
// Electronic ambient pad with bass drone + mid pad + high shimmer
// Bass: 55Hz @0.08, Mid: 220+330+440Hz @0.04 each w/ slow LFO sin(t*0.3)*0.02
// High shimmer: 880+1100Hz @0.02 w/ LFO sin(t*1.1)*0.01
// Soft limiter: clamp to [-0.85, 0.85]
function ambient() {
  const dur = 50.0;
  const n = samples(dur);
  const s = new Float64Array(n);

  console.log("  ... generating ambient.wav (50s, may take a few seconds)");

  for (let i = 0; i < n; i++) {
    const t = i / SR;

    // Bass drone
    const bass = sin(55, t) * 0.08;

    // Mid pad with slow LFO
    const lfoMid = Math.sin(t * 0.3) * 0.02;
    const mid = (sin(220, t) + sin(330, t) + sin(440, t)) * (0.04 + lfoMid);

    // High shimmer with faster LFO
    const lfoHigh = Math.sin(t * 1.1) * 0.01;
    const shimmer = (sin(880, t) + sin(1100, t)) * (0.02 + lfoHigh);

    // Combine and soft-limit
    let combined = bass + mid + shimmer;
    combined = Math.max(-0.85, Math.min(0.85, combined));
    s[i] = combined;
  }

  return Array.from(s);
}

// ─── GENERATE ─────────────────────────────────────────────────────────────────
console.log("\n  Generating 10 SFX + ambient pad (pure PCM synthesis)\n");

writeWav("ping.wav",    ping());
writeWav("click.wav",   click());
writeWav("appear.wav",  appear());
writeWav("whoosh.wav",  whoosh());
writeWav("success.wav", success());
writeWav("tick.wav",    tick());
writeWav("swipe.wav",   swipe());
writeWav("message.wav", message());
writeWav("chime.wav",   chime());
writeWav("ambient.wav", ambient());

console.log(`\n  10 SFX + ambient.wav generated in /public/`);
console.log(`\n   Next step: npm start  ->  preview in Remotion Studio\n`);
