// One Line: The Funniest Excuse for Being Late
// u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64
//
// Brief checklist: build a program that writes ONE line, the funniest
// excuse for being late. Gate: /output/entry.txt is UTF-8 text of 1 to
// 200 characters, not only white space. One line, one joke, deadpan,
// specific and absurd; no paragraphs, explanations, or lists.
//
// Machine (makefun-winning-patterns §1.92/§1.96): a social trap, not a
// system glitch. The neighbour's corgi picked the shared elevator for
// the most intimate moment of her life; one polite step (holding the
// flashlight) quietly became an acquired role, and leaving halfway
// turned socially impossible. Three beats: premise (six puppies, in
// our elevator) -> commitment (I held the flashlight, so I am staff
// now) -> surrender closing that is a rule, not a summary ("You don't
// leave at puppy four"). The numbers are related, not decoration:
// six total, trapped at four, two still to go. Named intimate role
// (Mrs. Chen), physical prop (flashlight), passive speaker. Trimmed
// from the first draft: cap-200 winners ran 53-135 characters, so the
// line keeps the scene and drops every word that only explains it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — Mrs. Chen's corgi chose our elevator for six puppies, and I held the flashlight. You don't leave at puppy four.";

// Self-check the sealed gate before writing: UTF-8 text, 1-200
// characters, not only whitespace, exactly one line, no link.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`line is ${length} characters, outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-for-byte, so a partial or mangled write
// fails here instead of silently scoring zero.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`read-back mismatch: ${outPath} differs from LINE`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${length} characters (${bytes} bytes) to ${outPath}`);
