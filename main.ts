import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// First buy: restore access to job offers.
const firstBuy = "$100: $41 to fix the phone screen I read job offers on, ";
// Remaining buys: prepare for interviews and get there.
const remainingBuys = "$29 for a haircut and clean shirt, $30 for the train pass to interviews — ";
// Turn: explain what the purchases buy back.
const turn = "I'm not buying luck, I'm buying back the first impression I keep losing.";
const entry = firstBuy + remainingBuys + turn;

if (!entry.trim()) {
  throw new Error("Entry must not be empty or whitespace-only.");
}
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
const codePointCount = Array.from(entry).length;
if (codePointCount < 1 || codePointCount > 280) {
  throw new Error("Entry must contain 1 to 280 code points.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry + "\n", "utf8");
