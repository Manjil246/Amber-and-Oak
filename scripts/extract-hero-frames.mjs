/**
 * Builds `public/hero-frames/*.webp` + manifest. The site never loads video — only these images.
 *
 * Source (first match wins):
 *   1. public/Cheeseburger_transitions_to_202604070204.mp4
 *   2. public/hero-source.mp4
 *
 * Requires: ffmpeg on PATH
 * Run: bun run extract-frames
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public", "hero-frames");

const candidates = [
  path.join(root, "public", "Cheeseburger_transitions_to_202604070204.mp4"),
  path.join(root, "public", "hero-source.mp4"),
];

const input = candidates.find((p) => fs.existsSync(p));

if (!input) {
  console.error("No source MP4 found. Add one of:");
  for (const p of candidates) console.error("  -", p);
  process.exit(1);
}

console.log("Using:", path.relative(root, input));

fs.mkdirSync(outDir, { recursive: true });

for (const name of fs.readdirSync(outDir)) {
  if (/^frame_\d+\.(webp|jpg|jpeg)$/i.test(name)) {
    fs.unlinkSync(path.join(outDir, name));
  }
}

const pattern = path.join(outDir, "frame_%04d.webp");

execFileSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    input,
    "-vf",
    "fps=12,scale=960:-2",
    "-c:v",
    "libwebp",
    "-quality",
    "82",
    pattern,
  ],
  { stdio: "inherit" },
);

const files = fs
  .readdirSync(outDir)
  .filter((f) => /^frame_\d+\.webp$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

const manifest = {
  version: 1,
  count: files.length,
  ext: "webp",
  pad: 4,
  prefix: "frame_",
  basePath: "/hero-frames/",
  sourceFps: 12,
};

fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`\nWrote ${files.length} frames + manifest.json → ${outDir}`);
