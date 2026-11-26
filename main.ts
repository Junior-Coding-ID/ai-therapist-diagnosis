// Entry for make.fun bounty: "Your AI Therapist's Diagnosis"
// Slug: u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41
// Writes exactly one file: <output>/entry.txt with the final diagnosis text,
// no trailing newline, no extra content. Node only (node:fs).

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "You keep adding context until I recommend what you already decided. " +
  "Clinical finding: you are using me as a notary public.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
