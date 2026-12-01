// Entry for "The Funniest Thing Your Washing Machine Would Say"
// (make.fun bounty u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).
//
// Writes exactly one short first-person line, in the washing machine's
// voice, to /output/entry.txt. Deterministic, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: a weary confessional. The machine has read every secret the
// pockets carried, keeps them through every rinse — and then gossips to
// the one appliance that talks to the whole house.
const LINE =
  "I know about the lipstick on the collar, the sand in the pockets, the receipt you hid. I rinse. I repeat. I never tell — except to the dryer, and the dryer tells everyone.";

// Fail loudly instead of writing an entry the gate would reject.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1–280 non-whitespace characters, got ${LINE.length}`,
  );
}

// The grader mounts /output for us; OUTPUT_DIR only exists so the entry
// can be run locally without root. The path is always absolute — this
// program never writes a relative path.
const outDir = process.env.OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output already exists as a mount point in the grader sandbox.
}

writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
