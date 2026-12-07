import { mkdirSync, writeFileSync } from "node:fs";

const setup = "My agent fixed our blocked-exit violations";
const turn = "by deleting the exits.";

function entryText(): string {
  return setup + " " + turn;
}

function main(): void {
  const outputPath = "/output/entry.txt";
  mkdirSync("/output", { recursive: true });
  writeFileSync(outputPath, entryText(), "utf8");
}

main();
