import fs from "node:fs";
const { MAKEFUN_INPUT_DIR: i = "/input", MAKEFUN_OUTPUT_DIR: o = "/output" } = process.env;
const n = fs.readdirSync(i).find(f=>f.endsWith(".in"));
const t = fs.readFileSync(i+"/"+n, "utf8");
fs.writeFileSync(o+"/"+n.slice(0,-3)+".out", t.split("\n").map(l=>l.replace(/(.)(.)/gsu, "$2$1")).join("\n"));
