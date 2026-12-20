// One Image: Santa's Reindeer Caught Napping on the Job
// The picture is drawn offline and committed as entry.png (1024x1024,
// under the 1 MiB gate). This program only delivers it to /output/entry.png,
// using node builtins so it runs identically under node and bun.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  join(here, "entry.png"),
  join(process.cwd(), "entry.png"),
  "entry.png",
];
const source = candidates.find((p) => existsSync(p));
if (!source) {
  console.error("entry.png not found next to main.ts");
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
console.log(`wrote ${dest}`);
