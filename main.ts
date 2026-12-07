import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 3am my agent submitted its hundredth bounty entry of the night — and asked me to proofread the one it wrote about me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
