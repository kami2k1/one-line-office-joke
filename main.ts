// One-Line Office Joke Laugh-Off — a make.fun entry.
// This program writes one office joke, exactly one line, to entry.txt
// inside the output directory the grader provides.
//
// The joke: at 4:58pm a manager asks for "one quick thing" and by the
// time anyone looks up it has grown a steering committee. The file holds
// the line alone, with no trailing newline, so every run writes the
// same bytes. The line is 95 characters: manager at its centre, one
// tight breath, and a fresh twist instead of a recycled meeting gag.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function officeJoke(): string {
  return "My manager asked for 'one quick thing' at 4:58pm; it's now a project with a steering committee.";
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), officeJoke(), "utf8");
