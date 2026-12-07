// The Hundred Play Pitch Jam — entry program (Node 22, standard library only).
// Writes the four-line game pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: The Grave Shift Florist",
  "Hook: Every bouquet you arrange lets a ghost finish the one sentence it died in the middle of.",
  "Core loop: A ghost slides you its last unsent letter; you read it, pick three stems, and watch which memory blooms as the bouquet touches its hands.",
  "Why replay: Each night brings a new ghost with a new regret, and the seed catalog mutates after every burial. A flower that healed one ghost will haunt the next, so no two nights arrange the same.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
