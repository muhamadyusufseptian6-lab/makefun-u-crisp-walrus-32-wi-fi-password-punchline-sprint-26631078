import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wi-Fi Password Punchline Sprint — one line of comedy about Wi-Fi passwords.
// The line: a password-strength meter judges the password, the owner obeys,
// and the router still treats the owner as the intruder.
const LINE =
  "The meter called my password weak, so I added 3 symbols, 2 capitals and a year, and now the meter is happy and the router demands my ID.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the kit's sealed scorer requires /output/entry.txt to be
// UTF-8 text of 1 to 140 characters, not only whitespace. Fail loudly
// instead of writing an entry the gate would refuse.
const lineChars = [...LINE].length;
if (lineChars < 1 || lineChars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${lineChars}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
