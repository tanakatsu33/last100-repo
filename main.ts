import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: a fleeting lottery-ticket idea.
const setup = "I'd buy 100 lottery tickets — no. ";
// Turn: give the bakery one final Saturday.
const turn = "I'd buy my grandmother's failing bakery one last Saturday: $100 of flour, eggs and gas, ";
// Kicker: let her retire with the line still around the block.
const kicker = "open at dawn, sell out by nine, and let her retire knowing the line still went around the block.";
const entry = setup + turn + kicker;

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 280) {
  throw new Error("Entry must contain 1 to 280 characters.");
}

writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR || "/output", "entry.txt"), entry, "utf8");
