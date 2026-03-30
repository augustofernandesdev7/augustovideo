const { MsEdgeTTS, OUTPUT_FORMAT } = require("msedge-tts");
const fs = require("fs");
const path = require("path");

// ─── CONFIGURATION ─────────────────────────────────────────────────────────
// Voices: pt-BR-AntonioNeural, pt-BR-FranciscaNeural
//         en-US-GuyNeural, en-US-JennyNeural, es-ES-AlvaroNeural
const VOICE = "pt-BR-AntonioNeural"; // CUSTOMIZE: change to your preferred voice
const RATE = "-5%";                  // CUSTOMIZE: -10% slower, +10% faster

const OUTPUT_DIR = path.join(__dirname, "..", "public", "narration");

// ─── PER-SCENE SCRIPTS ─────────────────────────────────────────────────────
// RULES FOR PERFECT SYNC (30fps video):
// - Each scene narration starts 5 frames after the scene starts
// - Phrase 1 of narration → visual element 1 appears ~5-15f after phrase starts
// - Phrase 2 → visual 2, etc.
// - At 130 WPM: 1 word ≈ 14 frames. So "3 word phrase" ≈ 42 frames.
// - Leave silence at end of each scene (narrator finishes before scene ends)
//
// TIMING MATH:
// Scene 1 (315f = 10.5s) → narration max ~9s
// Scene 2 (135f = 4.5s)  → narration max ~4s
// Scene 3 (375f = 12.5s) → narration max ~11s
// Scene 4 (285f = 9.5s)  → narration max ~5s (dramatic silence on pipeline action)
// Scene 5 (255f = 8.5s)  → narration max ~8s
// Scene 6 (285f = 9.5s)  → narration max ~6s (dramatic pauses between CTA words)

const SCENES = [
  {
    file: "scene1.mp3",
    // CUSTOMIZE: Your hook/problem statement (~9s, ~19 words)
    // Tip: 3 short punchy sentences separated by periods = natural TTS pauses
    text: "Seus leads chegam. Mas ninguém responde. Oitenta e um por cento dos clientes fecham com quem responde primeiro.",
  },
  {
    file: "scene2.mp3",
    // CUSTOMIZE: Your solution reveal (~4s, ~10 words)
    text: "Com o Connecta CRM, isso nunca mais vai acontecer.",
  },
  {
    file: "scene3.mp3",
    // CUSTOMIZE: Your key feature description (~11s, ~22 words)
    text: "Nossa IA responde em menos de três segundos, vinte e quatro horas por dia. Qualifica, argumenta e fecha o lead automaticamente.",
  },
  {
    file: "scene4.mp3",
    // CUSTOMIZE: Your process/pipeline description (~5s, ~10 words)
    text: "Visualize todo o seu funil de vendas em tempo real.",
  },
  {
    file: "scene5.mp3",
    // CUSTOMIZE: Your key metrics/stats (~8s, ~16 words)
    // Match word order to ring appearance delays in Scene5.tsx
    text: "287 por cento mais conversões. Menos de três segundos de resposta. Três vezes mais negócios fechados.",
  },
  {
    file: "scene6.mp3",
    // CUSTOMIZE: Your CTA — use short dramatic phrases separated by periods for natural pauses
    // Match to WORDS array in Scene6.tsx
    text: "Automatize. Qualifique. Feche. Connecta CRM.",
  },
];

async function generate() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  for (const scene of SCENES) {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {});

    const outputPath = path.join(OUTPUT_DIR, scene.file);
    process.stdout.write(`  ->  Generating ${scene.file}... `);

    const { audioStream } = tts.toStream(scene.text, { rate: RATE });

    await new Promise((resolve, reject) => {
      const ws = fs.createWriteStream(outputPath);
      audioStream.pipe(ws);
      ws.on("finish", () => {
        const bytes = fs.statSync(outputPath).size;
        if (bytes < 1024) reject(new Error("Empty file"));
        else { console.log(`OK  ${(bytes / 1024).toFixed(1)} KB`); resolve(bytes); }
      });
      ws.on("error", reject);
      audioStream.on("error", reject);
      setTimeout(() => reject(new Error("Timeout 60s")), 60000);
    });

    tts.close();
    await new Promise(r => setTimeout(r, 300));
  }

  console.log("\nAll narration files generated in public/narration/\n");
}

generate().catch(err => { console.error("Error:", err.message); process.exit(1); });
