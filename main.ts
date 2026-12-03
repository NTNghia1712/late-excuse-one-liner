// Entry for make.fun "Funniest Late Excuse: One Sentence, Judged": writes one excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late, a pigeon got in the elevator, pressed every floor, and when we finally reached the lobby it asked if I could stay for its performance review.";

// The gate takes 1 to 199 characters of UTF-8 text.
if (LINE.trim().length === 0 || [...LINE].length > 199 || LINE.includes("\n")) {
  throw new Error("line breaks the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
