// news-image-20261129 entry: writes the prepared news image to /output/entry.png
// The image (entry.png.b64) sums up Sunday 29 November 2026 as a newspaper
// front page: 41 stories, Spain's election result as the lead, 12 more cards
// (Pakistan troops to Saudi, Ukraine, Myanmar, Gaza, Kunar, Sudan, Georgia,
// Switzerland, Los Angeles quake, Crete, Israel, WHO measles) and 28 briefs,
// every item with a source and a certainty label, plus a DATE CHECK box.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const b64 = readFileSync(join(here, "entry.png.b64"), "utf8").trim();
const bytes = Buffer.from(b64, "base64");
// sanity check: the decoded bytes must really be a PNG before writing
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_MAGIC.every((b, i) => bytes[i] === b)) {
  throw new Error("entry.png.b64 does not decode to a PNG");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", bytes);
console.log(`wrote /output/entry.png (${bytes.length} bytes)`);
