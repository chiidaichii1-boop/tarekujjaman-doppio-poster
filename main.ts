// main.ts — Doppio poster entry for
// u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401
//
// The entrypoint copies POST.json from the repository root into the
// output directory. That is all it has to do: the house reads the post
// itself from X and writes its counts to /output/post.counts.json after
// this program runs.
//
// Reads paths from MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR, falling back
// to /input and /output. Never deletes the output directory itself.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory is owned by the harness; create it if it is
// missing, but never remove it.
mkdirSync(outputDir, { recursive: true });

const source = join(inputDir, "POST.json");
const target = join(outputDir, "POST.json");

// Fail fast on a malformed post file instead of copying bad bytes.
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (typeof parsed !== "object" || parsed === null || typeof parsed.url !== "string") {
  throw new Error(`POST.json must be a JSON object with a string "url" field: ${source}`);
}

copyFileSync(source, target);
console.log(`copied ${source} -> ${target}`);
