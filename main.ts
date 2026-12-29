// grilled-cheese-frico-skirt — one-line recipe entry for make.fun.
// The whole entry is the single sentence below; this program writes it
// to entry.txt in the harness output folder, byte for byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Butter 2 thick sourdough slices outside, pile 70g grated Comte, 40g Gruyere edge-to-edge, cook covered low 4 minutes, flip 3 till deep gold, pushing stray cheese onto crust as lacy frico edge.";

// The bounty gate takes 1 to 200 characters on one line; fail loudly
// rather than hand in a line the gate would refuse.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be 1-200 chars on one line, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the judged text is exactly the one sentence.
writeFileSync(join(outputDir, "entry.txt"), line);
