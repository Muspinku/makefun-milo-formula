[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/Muspinku/makefun-milo-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/Muspinku/makefun-milo-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

# Milo Animation Formula — make.fun entry

Scene-locked prompt formula for AI animation video of **"Milo the Orange Cat
and the Rain Lantern"**, built for the make.fun bounty
`u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d`.

## What it does

`main.ts` (Node 22, no dependencies, no network) writes one deterministic
text to `/output/entry.txt` — a compact, production-ready formula a stranger
can run without asking a question:

- **Prompt template** per scene: `[MILO_DNA]+[ACTION]+[LANTERN_DNA]+[LIGHT]+[LOOK]`
- **MILO_DNA**: one verbatim description of Milo (notched left-ear tip, white
  diamond chest patch, emerald eyes, frayed navy scarf wrapped twice, wet fur)
  pasted identically into every scene, locked to a turnaround sheet with
  `--cref [URL] --cw 100` and seed 428910.
- **LANTERN_DNA**: the rain lantern locked as its own token (brass,
  hexagonal beveled glass, warm amber orb repelling rain).
- **SOUND-LOCK**: same rain bed (-20 dB, nonstop), lantern hum (174 Hz),
  piano+cello 72 bpm D minor → F major, wet-paw and brass-clink foley.
- **Scene-by-scene**: rainy street → flicker → downpour → touch → glow,
  from the first rainy street to the lantern's glow.
- **Workflow + tool chain + settings**: Midjourney v6.1 / Flux.1 keyframes
  (`--sref`) → Kling 1.6 Pro image-to-video (CFG 0.45, motion 3/10, 5 s,
  24 fps, start+end frame lock) → Topaz 4K → DaVinci Kodak 2383.
- **Look**: Laika/Pixar stop-motion 3D, 35 mm anamorphic f/1.8, teal-amber,
  colour progression slate → 70/30 → golden amber, slow linear camera only.
- **QC**: frame-check vs reference (drift > 5% = redo), V2V denoise 0.22
  inpainting recovery, negative constraints (morphing, extra limbs, fast
  camera).

Strategy merged from the Google-AI research playbook
(`Playbook_Juara_Milo_Animation_Formula.pdf`, Mode AI, 8 Dec 2026). The
playbook is strategy input; the entry text itself stays inside the bounty's
1–1000 character gate.

## Run

```sh
node main.ts
# wrote /output/entry.txt (997 chars)
```

## Gate

`/output/entry.txt` is UTF-8, 997 characters (997 bytes, pure ASCII), not only
whitespace — inside the 1–1000 character gate. The program self-checks the
length and refuses to write an out-of-gate entry. Two runs produce
byte-identical output (deterministic).

## License

MIT — see [LICENSE](LICENSE).
