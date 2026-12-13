// Build: the finished site is checked in under site/ as plain static files.
// This copies it to dist/ so any static host (Vercel, GitHub Pages) can serve it
// with the usual "npm run build" plus an output directory of dist.
import { cp, rm, mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = path.dirname(new URL(import.meta.url).pathname);
const repo = path.resolve(root, "..");
const source = path.join(repo, "site");
const target = path.join(repo, "dist");

if (!existsSync(source)) {
  console.error("site/ is missing, nothing to build");
  process.exit(1);
}

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });

const files = await readdir(target, { recursive: true });
console.log(`built ${files.length} entries into dist/`);
