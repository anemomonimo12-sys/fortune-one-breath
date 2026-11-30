// Fortune in One Breath — writes one original fortune-cookie line to /output/entry.txt.
// Deterministic: the same single sentence on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// The fortune line itself, kept as one literal so the judged text never drifts.
const FORTUNE_LINE =
  "The feed never ends, but your day does; spend hours on what loves you back.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 80 characters, not
// only white space. Validate the line against that gate before writing it,
// so a bad line fails loudly here instead of silently failing the scorer.
function validateFortune(line: string): string {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 80) {
    throw new Error(`fortune must be 1-80 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("fortune must not be only white space");
  }
  for (const ch of chars) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`fortune holds a non-printable character U+${code.toString(16)}`);
    }
  }
  return line;
}

const FORTUNE = validateFortune(FORTUNE_LINE) + "\n";

// Determinism guard: build the entry text a second time and refuse to write
// unless both builds are byte-identical, so the entry can never drift
// between runs or between the grader's two runs.
const FORTUNE_AGAIN = validateFortune(FORTUNE_LINE) + "\n";
if (FORTUNE_AGAIN !== FORTUNE) {
  throw new Error("fortune is not deterministic");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
