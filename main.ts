import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One-line roast of Rust: the lifetime-annotation tax on tiny functions.
const LINE =
  "Rust asked for a lifetime annotation, so my five-line function now has a signature longer than its own obituary.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, LINE + "\n", "utf8");
  try {
    chmodSync(file, 0o644);
  } catch {
    // File permissions are best-effort; the entry itself is already written.
  }
}

main();
