// The Funniest One-Line Excuse Your Toaster Gave for Burning Your Breakfast
//
// Brief constraints I worked against:
//   - Exactly one line of English, at most 160 characters.
//   - First-person voice of the toaster itself, excusing toast burned black.
//   - No title, no quotation marks around the whole line, no explanation after.
//   - Judging favours a concrete detail/image first, a convincing toaster
//     voice, and a punchline that lands in the back half of the line.
//     Generic "it was an accident" energy is penalised.
//
// Three candidate directions I drafted and weighed:
//
//   1. The neglected crumb tray.
//      "I cremated your toast because you haven't emptied my crumb tray
//       since October, and arson was the only way to get you to shake me
//       over the sink."
//      Petty and specific, and "arson" is a fun escalation. But the grudge
//      is a maintenance complaint, which is the most obvious toaster
//      grievance there is — a judge has probably read forty versions of it.
//
//   2. The abused setting / slammed lever.
//      "You keep slamming my lever down on 7 like I owe you money, so yes,
//       I held your sourdough under until it matched your personality."
//      Good voice, and blaming the dial is very toaster. The weakness is
//      the ending: "matched your personality" is a generic insult that
//      could be stapled onto any appliance. The punchline is not earned
//      by the setup.
//
//   3. The metal fork (winner).
//      "I burned your toast on purpose: you fish bagels out of me with a
//       metal fork every morning, so one of us had to show a survival
//       instinct."
//      This wins because the concrete image does double duty. Fishing
//      bread out of a live toaster with a metal fork is a real, specific,
//      slightly horrifying owner habit — instantly visualised, and it
//      gives the toaster a motive that is not mere pettiness but
//      self-preservation. The confession up front ("on purpose") kills
//      any accident reading, the colon sets up the evidence like a
//      grievance being read into the record, and the punchline in the
//      back half flips the power dynamic: the appliance is the only
//      party in the kitchen behaving rationally. The owner, not the
//      toaster, is the hazard — and the toaster knows it.
//
// Edit passes on the winner:
//   - Pass 1 had "...and I'd rather be feared than electrocute us both
//     before coffee." Funny, but "electrocute us both" explains the joke
//     the fork already implies. Cutting the explanation made room for
//     "every morning", which turns a one-off into a pattern the toaster
//     has endured — much better grudge fuel.
//   - Pass 2 tried "a survival instinct" vs "some survival instinct".
//     "A" is drier and more deadpan; "some" sounded like a sitcom line.
//   - Pass 3 checked the rhythm out loud: confession, evidence, verdict.
//     Three beats, no wasted words, and the last five words carry the
//     laugh. Length sits comfortably under the 160-character cap, so no
//     further compression was needed at the expense of the image.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 160;

const line: string =
  "I burned your toast on purpose: you fish bagels out of me with a metal fork every morning, so one of us had to show a survival instinct.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line, but it contains a newline.");
}

if (line.length > MAX_CHARS) {
  throw new Error(
    `Entry is ${line.length} characters, over the ${MAX_CHARS}-character cap.`,
  );
}

const outputPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`(${line.length} characters)`);
