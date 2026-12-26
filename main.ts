import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const swapped = text
  .split("\n")
  .map((line) => line.replace(/([\s\S])([\s\S])/gu, "$2$1"))
  .join("\n");
writeFileSync("/output/" + name.slice(0, -3) + ".out", swapped);
