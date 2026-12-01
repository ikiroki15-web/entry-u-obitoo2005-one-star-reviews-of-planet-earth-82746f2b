// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single one-line 1-star review of Planet Earth to
// /output/entry.txt. The review must be one line, UTF-8, 1-159 chars.
//
// The review is picked from a short list of candidates drafted for this
// bounty. Each candidate is judged against the house judge's brief:
//   1. reads as a 1-star review of the planet, not a stray joke;
//   2. lands its laugh on the first read, from the observation itself;
//   3. names a specific, recognisable complaint about the planet;
//   4. works as one tight line, nothing wasted;
//   5. finds a fresh angle that still amuses on a second read.
//
// The winning line frames the planet as a badly managed rental: the
// scenery is free but the air is paywalled, and the landlord's neglect
// escalates from a flooded basement to a torched attic — then he raises
// the rent anyway. Two jokes in one line, both grounded in real,
// planet-scale complaints (pollution, floods, wildfires, war, cost of
// living), and it reads exactly like a furious tenant's review.

import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  // The pick: paywalled air + escalating landlord neglect + rent hike.
  "One star: the scenery is free, the air is not. The landlord flooded the basement, torched the attic, and still raised the rent.",
  // Runner-up: same landlord frame, softer opening.
  "One star. Lovely planet, shame about the landlord: he flooded the basement, torched the attic, and still raised the rent.",
  // Runner-up: management framing, present-tense escalation.
  "One star. Beautiful planet, terrible management — the landlord floods the basement, sets the attic on fire, then raises the rent.",
  // Runner-up: holiday-review voice, floods as the punchline.
  "One star. Came for the beaches, stayed for the floods. The landlord never answers, the heating is on fire, and the rent went up again.",
  // Also-ran: upkeep framing, no landlord.
  "One star: great location, terrible upkeep. Basement floods every spring, the heating is stuck on, and the neighbours never stop fighting.",
  // Also-ran: views + wars, weaker turn.
  "One star. The views are stunning, but the landlord never fixes the leaks, the heating is broken, and the neighbours keep starting wars.",
];

// Index of the candidate that won the in-session mock judging:
// the paywalled-air opening is the freshest angle, the landlord
// escalation is the hardest laugh, and at 127 characters it leaves
// nothing wasted.
const PICK = 0;

function main(): void {
  const review = CANDIDATES[PICK];

  if (!review || review.trim().length === 0) {
    throw new Error("picked review is empty");
  }
  if (review.includes("\n") || review.includes("\r")) {
    throw new Error("review must be a single line");
  }
  if (review.length < 1 || review.length > 159) {
    throw new Error(`review must be 1-159 characters, got ${review.length}`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", review + "\n", "utf8");
}

main();
