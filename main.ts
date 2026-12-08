// Milo Animation Formula — make.fun program/v1 entry.
// Writes the scene-locked formula for "Milo the Orange Cat and the Rain Lantern"
// to /output/entry.txt. Gate: UTF-8, 1-1000 chars, not only whitespace.
// Deterministic: no network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `MILO FORMULA — per scene: [CHAR-LOCK]+[SCENE]+[CAMERA]+[SOUND-LOCK].
CHAR-LOCK — paste verbatim EVERY scene, never paraphrase: "Milo, small ginger tabby kitten, round face, big amber eyes, white chest, pink nose, short legs, head:body 1:1.5, 3D Pixar fur." Same ref image, seed 42, model/version all scenes; reject differing frames.
SCENES: 1 rainy street: Milo under awning. 2 alley: follows glow. 3 lantern found: old paper lantern. 4 glow: hum rises, rain softens, Milo smiles. 5 home: door opens, warm interior.
SOUND-LOCK: rain bed -18dB every scene; lantern hum 220Hz sine, +3dB when lit; piano+strings 72bpm major; no dialogue, one soft meow, same take.
WORKFLOW: Runway Gen-4/Kling 2.1, 1080p, 24fps, 5s/scene, motion 5, camera fixed per scene, neg: "extra limbs, changed fur, second cat". Topaz upscale; DaVinci teal shadows/amber highlights, LUT RainGlow; QC frame-compare vs ref, drift >5% = regenerate.
LOOK: low-key, amber key, blue rain rim, 35mm, dolly-in, eye-level, same grade.`;

const text = ENTRY.trim();
if (text.length < 1 || text.length > 1000 || !text.trim()) {
  throw new Error(`entry length ${text.length} outside gate 1-1000`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} chars)`);
