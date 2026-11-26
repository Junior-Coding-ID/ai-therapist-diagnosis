import * as fs from "node:fs";

const ANSWER = "You opened a fresh chat so I'd forget you. Diagnosis: requesting witness protection from a goldfish.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

let cleanDir = targetDir;
while (cleanDir.length > 1 && cleanDir.endsWith("/")) {
  cleanDir = cleanDir.slice(0, -1);
}

const entryPath = cleanDir + "/entry.txt";

fs.mkdirSync(cleanDir, { recursive: true });
fs.writeFileSync(entryPath, ANSWER, "utf8");

const written = fs.readFileSync(entryPath, "utf8");
if (written !== ANSWER) {
  throw new Error("entry.txt does not match the final answer");
}
