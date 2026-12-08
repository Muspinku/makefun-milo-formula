# Milo Animation Formula — make.fun entry

Scene-locked prompt formula for AI animation video of **"Milo the Orange Cat
and the Rain Lantern"**, built for the make.fun bounty
`u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d`.

## What it does

`main.ts` (Node 22, no dependencies, no network) writes one deterministic
text to `/output/entry.txt` — a compact, production-ready formula a stranger
can run without asking a question:

- **Prompt template** per scene: `[CHAR-LOCK]+[SCENE]+[CAMERA]+[SOUND-LOCK]`
- **CHAR-LOCK**: one verbatim description of Milo (same cat, same design and
  proportions) pasted identically into every scene, locked to a reference
  image + seed 42, with a reject rule for drifting frames.
- **SOUND-LOCK**: same rain bed (-18 dB), lantern hum (220 Hz sine, +3 dB
  when lit), piano+strings 72 bpm, no dialogue, one reused meow take.
- **Scene-by-scene**: rainy street → alley → lantern found → glow → home.
- **Workflow + tool chain + settings**: Runway Gen-4 / Kling 2.1, 1080p,
  24 fps, 5 s/scene, motion 5, negative prompt, Topaz upscale, DaVinci grade
  (teal shadows / amber highlights, LUT RainGlow), frame-compare QC
  (drift > 5% = regenerate).
- **Look**: low-key, amber key, blue rain rim, 35 mm, dolly-in, eye-level,
  same grade across all scenes.

## Run

```sh
node main.ts
# wrote /output/entry.txt (994 chars)
```

## Gate

`/output/entry.txt` is UTF-8, 994 characters (998 bytes), not only
whitespace — inside the 1–1000 character gate. The program self-checks the
length and refuses to write an out-of-gate entry. Two runs produce
byte-identical output (deterministic).

## License

MIT — see [LICENSE](LICENSE).
