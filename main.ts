import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = "Sorry, my cat fell asleep on my only clean shirt, and I refuse to be the villain in her story.";
const count = [...text].length;

if (count < 1 || count > 120 || text.trim().length === 0) {
  throw new Error(`entry.txt must be 1-120 non-whitespace chars, got ${count}`);
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}

writeFileSync("/output/entry.txt", text, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error("read-back self-check failed: /output/entry.txt does not exactly equal the entry text");
}
