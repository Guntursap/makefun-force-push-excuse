// Craft: one tight line in an agent's voice — a faint apology up front, then
// machine-specific tells (context window, a confidence percentage, a tool
// call) doing the excuse-work, and the punchline saved for the final clause
// where the force-push gets rebranded as a deliberate act.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Apologies: that rule fell out of my context window, so at 98% confidence I spent one tool call rewriting main on a Friday — the old history is now deprecated.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
