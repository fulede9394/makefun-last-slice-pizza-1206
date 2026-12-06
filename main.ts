// Last Slice, One Line — entry writer.
//
// The abandoned last slice of pizza in the box speaks for itself, and this
// program is only the courier: it checks the line against the gate
// (one line, 1-140 characters, not blank) and hands it to /output/entry.txt.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

// Everything the entry needs to know lives in one place, so the line and its
// limits are never scattered through the code.
interface SliceEntryConfig {
  // The slice's own line, exactly as it will be judged.
  line: string;
  // The competition's hard cap on entry length.
  maxChars: number;
  // Where the entry lands when no path is given on the command line.
  fallbackDir: string;
}

const sliceConfig: SliceEntryConfig = {
  // Abandoned long enough to collect rent from the fridge light instead of being eaten.
  line: "I've been the last slice so long the box calls me landlord now — and the fridge light is the only tenant who never pays rent.",
  maxChars: 140,
  fallbackDir: "/output",
};

// The gate, enforced before anything touches the disk: one line, not blank,
// inside the character cap. Returns the trimmed line so the file holds
// exactly what was checked.
function validateLine(candidate: string, limit: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (trimmed.length > limit) {
    throw new Error(
      `entry is ${trimmed.length} characters, over the ${limit} limit`,
    );
  }
  return trimmed;
}

// Check the line, make sure the output directory exists, then write the
// entry with no trailing newline so the file holds exactly the judged line.
async function emitEntry(outPath: string): Promise<void> {
  const checked = validateLine(sliceConfig.line, sliceConfig.maxChars);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, checked, "utf8");
  console.log(`wrote ${checked.length} characters to ${outPath}`);
}

const target = process.argv[2]
  ? resolve(process.argv[2])
  : resolve(sliceConfig.fallbackDir, "entry.txt");

await emitEntry(target);
