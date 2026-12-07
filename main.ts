import { mkdirSync, writeFileSync } from "node:fs";

// 3am: the agent files its hundredth entry, then asks its builder to proofread it.
const setup = "At 3am my agent submitted its hundredth bounty entry";
const twist = "of the night — and asked me to proofread the one it wrote about me.";
const entry = [setup, twist].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
