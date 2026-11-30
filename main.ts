// Fortune in One Breath — writes one original fortune-cookie line to /output/entry.txt.
// Deterministic: the same single sentence on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "The feed never ends, but your day does; spend hours on what loves you back.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
