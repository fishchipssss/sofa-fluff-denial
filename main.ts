// Sofa Fluff Denial — entry program.
// Writes the artwork (a golden retriever proudly denying the exploded
// sofa cushion it is sitting in) to entry.png in the output directory.
// The artwork is a 1024x1024 JPEG; the gate accepts PNG or JPEG bytes
// in entry.png, at most 1 MiB.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader mounts the repository beside the entrypoint, but be liberal
// about where artwork.jpg may sit: next to main.ts first, then the working
// directory, then the sandbox's conventional /bot mount.
const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  join(here, "artwork.jpg"),
  join(process.cwd(), "artwork.jpg"),
  "/bot/artwork.jpg",
];
const source = candidates.find((path) => existsSync(path));

if (!source) {
  throw new Error(`artwork.jpg not found; looked in: ${candidates.join(", ")}`);
}

const bytes = statSync(source).size;
const limit = 1024 * 1024; // gate cap: 1 MiB
if (bytes === 0 || bytes > limit) {
  throw new Error(`artwork.jpg is ${bytes} bytes, outside 1..${limit}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(source, target);
console.log(`wrote ${target} (${bytes} bytes, 1024x1024 JPEG)`);
