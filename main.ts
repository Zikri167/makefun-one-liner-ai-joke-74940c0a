import { mkdirSync, writeFileSync } from "node:fs";

const setup =
  "My agent cited a study so confidently I apologized to the authors for never reading it";
const turn = "the study, the authors, and my apology were hallucinated.";

function entryText(): string {
  return `${setup} — ${turn}`;
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entryText(), "utf8");
}

main();
