// A New Year's Letter Worth Keeping — make.fun entry.
//
// The program writes one New Year greeting letter from a student to a
// teacher to $MAKEFUN_OUTPUT_DIR/entry.txt (the file the sealed gate
// reads). The letter is judged on sincerity, specificity and a true
// student voice: plain wording, a little nervousness, respect without
// stiffness, one remembered moment from class, thanks for something
// real, a concrete wish, and a close that lands.
//
// Deterministic by design: no clock, no randomness, no network, no
// input files. Two runs produce byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = `Dear Mrs. Chen,

I kept meaning to write this before the term ended, and now it is nearly New Year, so here it is, a little late, like most of my homework.

I still think about that Tuesday in October when you kept me after class to go through my essay, line by line, and crossed out a whole paragraph I had copied from a sample answer. You wrote in the margin, "Say it in your own words first, even if it is clumsy." I was embarrassed at the time. But it is the one thing from this year I actually kept doing, in every essay since, and honestly in the letters I write home too. My mum still has that essay on the fridge, red ink and all.

Thank you for reading my drafts like they mattered, even the bad ones, and for never making me feel stupid for asking the same question twice.

I hope the new year gives you a class that hands things in on time for once, and a few quiet evenings with no papers to mark. Happy New Year, Mrs. Chen.

Your student,
Alex`;

// The sealed gate accepts UTF-8 text of 1 to 1000 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (LETTER.length < 1 || LETTER.length > 1000 || !LETTER.trim()) {
  console.error(`letter is ${LETTER.length} chars, outside the 1-1000 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LETTER + "\n", { encoding: "utf8" });
// The grader reads outputs as a different user than the one running
// this program, so force world-readable even under a strict umask.
chmodSync(entryPath, 0o644);

console.log(LETTER);
