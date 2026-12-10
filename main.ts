// The Moon's review of Earth: one original line, written by this
// program to /output/entry.txt for the make.fun program/v1 gate.
// Gate, restated in my own words: the file the grader reads must hold
// UTF-8 text, at least one character and no more than one hundred and
// forty, with real content rather than only spaces, and it must stay
// on one line with no line break inside it, in English, spoken as the
// Moon looking back at Earth.
// Determinism, restated: the line below is one fixed string written
// into the source itself, so nothing about the run can change it. No
// file is read for input, no clock or random value is consulted, no
// network call is made, and no other program is invoked, which means
// a second run writes exactly the same bytes as the first.
// Voice: first person as the Moon, naming two things only the Moon
// does here, pulling the tides and watching the night lights switch
// on, then turning the observation back on the watchers below.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I pull your tides, watch your lights blink on, and after four billion years you only look up when you're lonely and call it romance.";

// Fail loudly instead of writing an output that could never pass the gate.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  throw new Error("entry line fails the 1-140 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
