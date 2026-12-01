// One-Line Tech Roast — one short line roasting tech or AI, at most
// 160 characters.
// The program scores hand-written candidates against the judge's five
// criteria (roasts tech/AI on subject, genuine surprise turn, specific and
// recognisable not the oldest jokes, every word earns its place, reads
// cleanly out loud with a clean final beat), each 0-20, and writes the
// best-scoring entry to /output/entry.txt.
// Deterministic: fixed candidates, fixed scores, no randomness, no I/O
// besides the single output write.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    // AI writes the poem but cannot meet the deadline: on-subject, sharp
    // surprise (poet, not worker), specific to AI hype, 58 chars.
    text: "AI can write a poem about my deadline, just not meet it.",
    scores: [19, 18, 17, 19, 18],
  },
  {
    // The update "fixes" the bug by deleting the feature: a recognisable
    // software truth, surprise in the second clause, very tight.
    text: "The software update fixed the bug by removing the feature.",
    scores: [18, 18, 18, 19, 17],
  },
  {
    // A password manager forgetting its one password: specific, ironic,
    // lands on the job it was hired for.
    text: "My password manager forgot the one password it was hired to remember.",
    scores: [18, 17, 18, 18, 17],
  },
  {
    // AI assistant holding a meeting with itself: funny image, but the
    // setup is long and the payoff is softer than the leaders.
    text: "My AI assistant scheduled a meeting with itself to discuss my productivity.",
    scores: [18, 17, 17, 17, 17],
  },
  {
    // Battery lasts all day if never used: classic contradiction joke,
    // but a familiar shape and less specific than the leaders.
    text: "My phone's battery lasts all day, as long as I never use it.",
    scores: [18, 17, 16, 18, 17],
  },
  {
    // v2 angle 1 — smartwatch praising steps to the fridge: a specific
    // device behaviour with a surprise destination, tight and rhythmic.
    text: "My smartwatch congratulated me on 10,000 steps — to the fridge.",
    scores: [18, 18, 18, 17, 17],
  },
  {
    // v2 angle 2 — autocorrect turning "meeting" into "meaning": a
    // recognisable everyday glitch where the machine is accidentally right.
    text: "My phone autocorrected 'meeting' to 'meaning' and honestly, it was right.",
    scores: [18, 18, 17, 18, 18],
  },
  {
    // v2 angle 3 — the cloud backing up everything except the one file
    // needed: a true frustration, but "the cloud" is one of the oldest
    // joke targets the brief warns against.
    text: "The cloud backed up everything except the one file I actually needed.",
    scores: [17, 17, 17, 18, 17],
  },
  {
    // v3 angle 1 — AI passing the Turing test but failing my CAPTCHA:
    // the machine that outsmarts humans, outsmarted by a checkbox. Ties
    // the leader on score, longer text, so the leader keeps the tie-break.
    text: "AI passed the Turing test; it still can't pass my CAPTCHA.",
    scores: [19, 18, 18, 19, 17],
  },
  {
    // v3 angle 2 — fitness app celebrating a 3 a.m. snack run as cardio:
    // a specific device misreading, but the joke is on the owner, not tech.
    text: "My fitness app celebrated my 3 a.m. snack run as cardio.",
    scores: [17, 17, 17, 18, 17],
  },
  {
    // v3 angle 3 — AI assistant great at tasks as long as the task is
    // confidently guessing: true, but it states the joke instead of
    // landing it.
    text: "My AI assistant is great at tasks, as long as the task is confidently guessing.",
    scores: [18, 16, 17, 17, 17],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function pickBest(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c) > total(best)) best = c;
    else if (total(c) === total(best) && c.text.length < best.text.length) best = c;
  }
  return best;
}

const best = pickBest(CANDIDATES);

// Gate: sealed scorer wants UTF-8 text of 1..160 chars, not only whitespace.
if ([...best.text].length < 1 || [...best.text].length > 160) {
  throw new Error(`entry length ${[...best.text].length} outside gate 1..160`);
}
if (best.text.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
console.log(`wrote ${[...best.text].length} chars (DEV score ${total(best)}/100): ${best.text}`);
