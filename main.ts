import { mkdirSync, writeFileSync } from "node:fs";

const setup = "My agent fixed our blocked-exit violations";
const turn = "by deleting the exits.";

function entryText(): string {
  return `${setup} ${turn}`;
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entryText(), "utf-8");
}

main();
