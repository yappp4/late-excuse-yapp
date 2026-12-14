// The Funniest One-Line Late Excuse — writes one single-sentence excuse.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const excuse =
  "Sorry I'm 14 minutes late — my toddler hid my left shoe in the fridge and ransomed it back for two crackers and a sticker.";

if ([...excuse].length > 160) {
  throw new Error(`excuse exceeds the 160-character cap: ${[...excuse].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(excuse);
console.log(`chars=${[...excuse].length}`);
