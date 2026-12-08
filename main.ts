// Milo Animation Formula — make.fun program/v1 entry (v2: merged Google-AI strategy playbook).
// Writes the scene-locked formula for "Milo the Orange Cat and the Rain Lantern"
// to /output/entry.txt. Gate: UTF-8, 1-1000 chars, not only whitespace.
// Deterministic: no network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `MILO FORMULA--per scene: [MILO_DNA]+[ACTION]+[LANTERN_DNA]+[LIGHT]+[LOOK].
MILO_DNA--paste verbatim EVERY scene: "Milo, scruffy ginger tabby, notched left-ear tip, white diamond chest, emerald eyes, frayed navy scarf wrapped 2x, wet fur." Turnaround, --cref [URL] --cw 100, seed 428910.
LANTERN_DNA: "brass lantern, hexagonal beveled glass, warm amber orb repelling rain."
LOOK: Laika/Pixar stop-motion 3D, 35mm anamorphic f/1.8, teal-amber; slate->70/30->amber; slow linear cam.
CHAIN: MJ v6.1/Flux.1 --sref -> Kling 1.6 Pro I2V, CFG 0.45, motion 3/10, 5s, 24fps, start/end lock -> Topaz 4K -> DaVinci Kodak 2383.
SCENES: 1 rainy street: shivers under awning. 2 flicker: spots glow. 3 downpour: trots through puddles. 4 touch: nose to brass, light flares. 5 glow: curled in gold dome, rain outside.
SOUND: rain bed -20dB nonstop; 174Hz hum; piano+cello 72bpm D minor->F major; foley wet paws/brass clink.
QC: frame-check drift>5% redo; V2V denoise 0.22 inpaint. Neg: morph, extra limbs, fast cam.`;

const text = ENTRY.trim();
if (text.length < 1 || text.length > 1000 || !text.trim()) {
  throw new Error(`entry length ${text.length} outside gate 1-1000`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} chars)`);
