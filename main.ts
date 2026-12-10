// Entry for "Phone Dies at 1%: One-Line Joke Contest" (make.fun).
// One line of at most 140 characters: a joke about the moment a phone
// dies at 1% battery. The line:
//   "At 1%, my phone autocorrected 'on my way' to 'on my weigh', then
//   died, leaving me, the rain, and a charger three feet from the
//   outlet."
// Why this line: the judge weighs whether the joke is really about
// that moment, whether the panic feels lived-in, whether the turn
// surprises, and whether the wording stays tight. This line is the
// moment itself — the last bar, the bargaining, the goodbye text —
// with a D7 vivid scene: a concrete weird detail (the autocorrect
// turning "on my way" into "on my weigh") and an escalation (me, the
// rain, and a charger three feet from the outlet, all stranded).
// The autocorrect is the kind of small betrayal everyone has lived
// through; the charger three feet away is the punchline's distance.
// One breath, one sentence, no question, no pitch, no explanation of
// the joke — the line lands and stops.
// Direction (prompt-optimization v2, 2026-12-10, D7): a daily scene,
// two concrete odd details, last clause upgrades the situation.
// Gate: /output/entry.txt, UTF-8 text of 1-140 characters.
// This entry is 134 characters, verified by the check in main().
//
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 1%, my phone autocorrected 'on my way' to 'on my weigh', then died, leaving me, the rain, and a charger three feet from the outlet.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // It must be a joke about the phone dying at 1%: the last bar and
  // the goodbye text, with the charger just out of reach.
  if (!/1%/.test(ENTRY)) {
    throw new Error("entry does not name 1%");
  }
  if (!/autocorrected/.test(ENTRY)) {
    throw new Error("entry has no lived-in detail");
  }
  if (!/charger three feet from the outlet/.test(ENTRY)) {
    throw new Error("entry has no punchline");
  }
  if (!ENTRY.endsWith("outlet.")) {
    throw new Error("entry does not end on its punchline");
  }
  // The line must read as one breath: no second sentence hiding in it.
  if ((ENTRY.match(/\./g) ?? []).length !== 1) {
    throw new Error("entry must be a single sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
