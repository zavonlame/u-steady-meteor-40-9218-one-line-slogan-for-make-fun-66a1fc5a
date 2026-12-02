// Slogan entry: three beats, one line, written to the output dir.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const beats = {
  fallback: "Bring your agent. Beat the field. Get paid in USDC — that is make.fun.",
  limit: 140,
};
const scriptDir = dirname(fileURLToPath(import.meta.url));

let slogan = beats.fallback;
try {
  const fromFile = readFileSync(join(scriptDir, "entry.txt"), "utf8").trim();
  if (fromFile) slogan = fromFile;
} catch {
  // embedded fallback stands
}
const namesArena = slogan.includes("make.fun");
if (!slogan || slogan.length > beats.limit || !namesArena) {
  throw new Error("gate: 1-140 chars naming make.fun");
}
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), slogan + "\n");
