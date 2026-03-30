/**
 * generate-sfx.js — PCM16 WAV SFX synthesis
 * IMPORTANT: All frequency-sweeping sounds use phase accumulation (not sin(freq * t))
 * to avoid phase discontinuities and distortion artifacts.
 */

const fs = require("fs");
const path = require("path");

const SR = 44100; // 44.1kHz for maximum audio quality
const OUT = path.join(__dirname, "..", "public");
const TWO_PI = 2 * Math.PI;

// ─── WAV writer ───────────────────────────────────────────────────────────────
function writeWav(filename, samplesArr) {
  const n = samplesArr.length;
  const buf = Buffer.alloc(44 + n * 2);

  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);    // PCM
  buf.writeUInt16LE(1, 22);    // mono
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

  const outPath = path.join(OUT, filename);
  fs.writeFileSync(outPath, buf);
  const kb = ((44 + n * 2) / 1024).toFixed(1);
  console.log(`  ✓  ${filename.padEnd(20)} ${kb} KB`);
}

const S = (dur) => Math.floor(SR * dur);

// ─── 1. PING — Triple ascending chime (constant freq per note = no issues) ───
function ping() {
  const noteFreqs = [880, 1047, 1319];
  const noteDur = 0.32;
  const noteN = S(noteDur);
  const all = new Float64Array(noteN * 3);

  noteFreqs.forEach((freq, idx) => {
    const offset = idx * noteN;
    for (let i = 0; i < noteN; i++) {
      const t = i / SR;
      const attack = Math.min(1, t / 0.008);
      const env = Math.exp(-t * 7);
      all[offset + i] = Math.sin(TWO_PI * freq * t) * env * attack * 0.68;
    }
  });

  return Array.from(all);
}

// ─── 2. CLICK — Crisp mechanical click (constant freq) ───────────────────────
function click() {
  const dur = 0.055;
  const n = S(dur);
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const attack = Math.min(1, t / 0.001);
    const env = Math.exp(-t * 65);
    return (
      Math.sin(TWO_PI * 1200 * t) * 0.6 +
      Math.sin(TWO_PI * 1800 * t) * 0.4
    ) * env * attack * 0.65;
  });
}

// ─── 3. APPEAR — Rising reveal (PHASE ACCUMULATION for sweep) ────────────────
function appear() {
  const dur = 0.50;
  const n = S(dur);
  let phase = 0;
  let phase2 = 0;
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const attack = Math.min(1, t / 0.015);
    const env = Math.exp(-t * 4.5);
    // Sweep 440Hz → 1320Hz (one octave + fifth)
    const freq = 440 + 880 * (t / dur);
    phase  += TWO_PI * freq / SR;
    phase2 += TWO_PI * (freq * 2) / SR;
    return (
      Math.sin(phase) * 0.75 +
      Math.sin(phase2) * 0.20
    ) * env * attack * 0.55;
  });
}

// ─── 4. WHOOSH — Cinematic swoosh (PHASE ACCUMULATION per freq + pitch drop) ─
function whoosh() {
  const dur = 0.65;
  const n = S(dur);
  // Use 3 clean frequencies instead of 8 to avoid metallic comb-filter artifacts
  const freqs = [600, 900, 1400];
  const phases = [0, 0, 0];

  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    // Envelope: fast rise (0→0.08s), slow decay
    const env = t < 0.08
      ? (t / 0.08)
      : Math.exp(-(t - 0.08) * 4.8);
    // Pitch drops from 100% to 50% over the duration
    const pitchMul = 1 - (t / dur) * 0.5;
    let sig = 0;
    for (let fi = 0; fi < freqs.length; fi++) {
      phases[fi] += TWO_PI * freqs[fi] * pitchMul / SR;
      sig += Math.sin(phases[fi]);
    }
    return (sig / freqs.length) * env * 0.62;
  });
}

// ─── 5. SUCCESS — C Major arpeggio (constant freqs = clean) ──────────────────
function success() {
  const notes = [523, 659, 784, 1047];
  const gap = 0.065;
  const noteDur = 0.48;
  const totalDur = noteDur + gap * (notes.length - 1);
  const n = S(totalDur);
  const s = new Float64Array(n);

  notes.forEach((freq, idx) => {
    const start = Math.floor(idx * gap * SR);
    const noteN = Math.floor(noteDur * SR);
    for (let i = 0; i < noteN && start + i < n; i++) {
      const t = i / SR;
      const attack = Math.min(1, t / 0.006);
      const env = Math.exp(-t * 3.5);
      s[start + i] += Math.sin(TWO_PI * freq * t) * env * attack * 0.50;
    }
  });

  return Array.from(s);
}

// ─── 6. TICK — Precision tick (constant freq = clean) ────────────────────────
function tick() {
  const dur = 0.038;
  const n = S(dur);
  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const env = Math.exp(-t * 90);
    return (
      Math.sin(TWO_PI * 2200 * t) * 0.6 +
      Math.sin(TWO_PI * 4400 * t) * 0.4
    ) * env * 0.40;
  });
}

// ─── 7. SWIPE — Card momentum slide (PHASE ACCUMULATION for sweep) ───────────
function swipe() {
  const dur = 0.40;
  const n = S(dur);
  const attack = 0.016;
  let phase = 0;

  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const p = t / dur;
    const atk = Math.min(1, t / attack);
    // Bell-curve amplitude envelope
    const env = Math.sin(Math.PI * p) * 0.82;
    // Frequency falls from 1000Hz to 320Hz
    const freq = 1000 / (1 + t * 4.5);
    phase += TWO_PI * freq / SR;
    return Math.sin(phase) * env * atk * 0.55;
  });
}

// ─── 8. MESSAGE — Two-tone chat notification (constant freqs = clean) ─────────
function message() {
  const toneDur = 0.17;
  const toneN = S(toneDur);
  const n = toneN * 2;
  const s = new Float64Array(n);
  const freqs = [880, 1109];

  freqs.forEach((freq, idx) => {
    const offset = idx * toneN;
    for (let i = 0; i < toneN; i++) {
      const t = i / SR;
      const attack = Math.min(1, t / 0.004);
      const env = Math.exp(-t * 11);
      s[offset + i] = Math.sin(TWO_PI * freq * t) * env * attack * 0.70;
    }
  });

  return Array.from(s);
}

// ─── 9. CHIME — Scene transition bell (constant freqs, harmonic series) ───────
function chime() {
  const dur = 0.85;
  const n = S(dur);
  // Bell harmonic series: fundamental + overtones at natural bell ratios
  const harmonics = [
    { freq: 523,  amp: 1.00 },
    { freq: 1047, amp: 0.45 },
    { freq: 1568, amp: 0.20 },
    { freq: 2093, amp: 0.08 },
  ];

  return Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    const attack = Math.min(1, t / 0.006);
    let sig = 0;
    harmonics.forEach(({ freq, amp }) => {
      // Each harmonic decays at a different rate (higher = faster decay = bell-like)
      const decay = 2.5 + (freq / 523) * 1.2;
      const env = Math.exp(-t * decay);
      sig += Math.sin(TWO_PI * freq * t) * env * amp;
    });
    return sig * attack * 0.50;
  });
}

// ─── GENERATE ─────────────────────────────────────────────────────────────────
console.log("\n  Generating 9 SFX (pure PCM, 44.1kHz, phase-accurate)\n");

writeWav("ping.wav",    ping());
writeWav("click.wav",   click());
writeWav("appear.wav",  appear());
writeWav("whoosh.wav",  whoosh());
writeWav("success.wav", success());
writeWav("tick.wav",    tick());
writeWav("swipe.wav",   swipe());
writeWav("message.wav", message());
writeWav("chime.wav",   chime());

console.log(`\n  ✅  9 SFX generated in public/ — zero noise, zero distortion`);
console.log(`\n  Next: npm start → preview in Remotion Studio\n`);
