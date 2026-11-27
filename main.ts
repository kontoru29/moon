import { mkdirSync, writeFileSync } from "node:fs";

const line = "I have watched you howl at me for centuries. You never once asked how I was doing. Rude.";
const outPath = "/output/entry.txt";
if (line.length > 240) throw new Error("Line exceeds limit");
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, line, "utf8");
