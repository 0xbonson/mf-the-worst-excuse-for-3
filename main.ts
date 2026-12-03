import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for replying "k" to a three-paragraph message (<= 280 chars).
const ENTRY: string =
  "Your three paragraphs arrived while I was wrist-deep in a $4.99 Costco rotisserie chicken over the kitchen sink, so I typed k with my nose and went back to the dark meat.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
