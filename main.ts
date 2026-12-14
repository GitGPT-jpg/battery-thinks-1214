import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER = "You call me dramatic for dying at 20%,";
const PUNCH = "yet you run 47 apps at solar-flare brightness and treat chargers like emergency contacts.";
const MAX_CHARS = 200;

function validate(line: string): string {
  const text = line.trim();
  if (!text) throw new Error("entry is empty");
  if ([...text].length > MAX_CHARS) throw new Error(`entry exceeds ${MAX_CHARS} characters`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  return text;
}

const line = validate(`${OPENER} ${PUNCH}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
