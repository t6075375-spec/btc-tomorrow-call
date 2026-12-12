// BTC Tomorrow: The Sharpest One-Line Call
// A tiny Node 22 program: it validates one exact BTC
// close call and writes it where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// BTC trades near $47,850 after a sharp two-day selloff
// to $45,649 and a fast reclaim. The call: short
// covering into thin Sunday liquidity lifts the close
// to $48,420, above the $48,000 intraday high, before
// Monday sellers get a vote. Direction is unambiguous:
// up, through the high, driven by covering, not hope.
const CALL =
  "BTC closes tomorrow at $48,420: shorts who sold the " +
  "$45,649 flush cover into thin Sunday liquidity, and " +
  "the $48,000 high breaks before Monday sellers wake.";

const LIMIT = 160;

function validate(text: string): void {
  if (!text.trim()) throw new Error("call must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`call is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("call must be one line");
  if (!/\$\d{2},\d{3}/.test(text)) {
    throw new Error("call must name an exact dollar price");
  }
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(CALL);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), CALL, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", CALL, "utf8");
  } catch {
    // The primary directory already holds the entry.
  }
}
console.log(CALL);
console.log(`call written: ${CALL.length}/${LIMIT} characters`);
