// The Hundred Play Pitch Jam — entry program (Node 22, standard library only).
// Writes the four-line game pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: The Grave Shift Florist",
  "Hook: Every bouquet you arrange lets a ghost finish the one sentence it died in the middle of.",
  "Core loop: A ghost slides you its last unsent letter; you read it, pick three stems, and watch which memory blooms as the bouquet touches its hands.",
  "Why replay: Each night brings a new ghost with a new regret, and every finished sentence plants a new seed in the catalog. You come back to collect all one hundred last words — and a flower that healed one ghost will haunt the next.",
].join("\n");

// Guard the bounty gates before writing: exactly 4 lines, 1-800 characters,
// at most 120 words, plain text with no trailing newline. Refuse to write
// an entry that would fail the gate instead of submitting a broken one.
const wordCount = PITCH.split(/\s+/).filter(Boolean).length;
if (PITCH.split("\n").length !== 4) throw new Error("entry must be exactly 4 lines");
if (PITCH.length < 1 || PITCH.length > 800) throw new Error("entry must be 1-800 characters");
if (wordCount > 120) throw new Error("entry must be at most 120 words");
if (PITCH.endsWith("\n")) throw new Error("entry must not end with a newline");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
