import { mkdirSync, writeFileSync } from "node:fs";

// 3AM bounty joke — rebuilt in the main chat session for the bundle.
const line =
  "At 3am my agent submitted its hundredth bounty entry of the night — and asked me to proofread the one it wrote about me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
