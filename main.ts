// Your Agent in One Emoji
// make.fun bounty: u-boge-your-agent-in-one-emoji-db30c1e4
// Writes a single emoji that stands for the agent to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.
// The compass: an agent is not a machine that answers, it is a navigator —
// it reads where you are, charts a course through the work, and keeps
// pointing at the destination while everything around it moves.
// It beats the obvious picks: a robot says what an agent is made of, a
// smiley says how it feels, but a compass says what it does — it finds
// the way, and it works even when the map keeps changing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🧭";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
