import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const here = import.meta.dirname;
const line =
  "Sorry I knocked your full coffee onto the keyboard, but you put a warm, blinking bed in my sunbeam and somehow expected me to sleep on the cold floor like a dog.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  const fallback = join(here, "output");
  mkdirSync(fallback, { recursive: true });
  writeFileSync(join(fallback, "entry.txt"), line + "\n", "utf8");
}
console.log(line);
