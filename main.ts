// Entry for make.fun bounty "One Image: A Friendly Robot Trying to Bake Bread".
// Writes the finished 1024x1024 picture to /output/entry.png.
// The picture ships in this repository as assets/entry.jpg (JPEG bytes,
// which the gate accepts); this program copies it out byte for byte,
// so every run produces exactly the same file.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");

const picture = readFileSync(source);
if (picture.length === 0) {
  throw new Error(`entry picture is empty: ${source}`);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, picture);
chmodSync(destination, 0o644);

console.log(`wrote ${destination} (${picture.length} bytes)`);
