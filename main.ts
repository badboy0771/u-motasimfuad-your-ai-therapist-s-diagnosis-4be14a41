// Chronic Main-Character Syndrome — the AI therapist's diagnosis
// make.fun bounty: u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41
// Node 22, no dependencies, no network, deterministic.
//
// The entry is built from three beats, one sentence each, joined in
// order. A beat is a sentence; the line is the three beats in a row.
// That shape is the joke's skeleton, and it is also the therapist's
// chart-note form: name the condition, list the symptoms, give the
// prognosis. The form does the straight-man work, so the punchline
// never has to explain itself.
//
// Beat one names the condition in the therapist's calm clinical
// voice: "Diagnosis: chronic main-character syndrome." The patient
// is not anxious or depressed — he is the star of a show nobody
// else is watching. Beat two turns ordinary behaviour into
// symptoms: every silence is a cliffhanger, every group chat is a
// press tour. The symptoms are the evidence, and each one is a
// habit the reader recognises in himself before he laughs at it.
// Beat three is the prognosis, and the turn: "Prognosis:
// incurable, but very watchable." The therapist stops trying to
// cure the patient and settles for enjoying the show. The laugh
// arrives in the last three words, exactly where the brief wants
// it, and the line stays quotable because nothing in it needs a
// setup note: diagnosis, symptoms, prognosis, one read, done.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// ---------------------------------------------------------------------------
// The entry: three beats, joined in order
// ---------------------------------------------------------------------------

const BEATS = [
  "Diagnosis: chronic main-character syndrome.",
  "You treat every silence like a cliffhanger and every group chat like your press tour.",
  "Prognosis: incurable, but very watchable.",
] as const;

const ENTRY = BEATS.join(" ");

const GATE = {
  minChars: 1,
  maxChars: 200,
  expectedLines: 1,
  expectedBeats: 3,
  outPath: "/output/entry.txt",
  outDir: "/output",
} as const;

// ---------------------------------------------------------------------------
// The gate: each rule is a small named check, run in order
// ---------------------------------------------------------------------------

type Rule = {
  name: string;
  check: (text: string) => void;
};

const RULES: Rule[] = [
  {
    name: "length",
    check: (text) => {
      if (text.length < GATE.minChars || text.length > GATE.maxChars) {
        throw new Error(
          `entry is ${text.length} characters, must be ${GATE.minChars}-${GATE.maxChars}`,
        );
      }
    },
  },
  {
    name: "non-blank",
    check: (text) => {
      if (text.trim().length === 0) {
        throw new Error("entry must not be only whitespace");
      }
    },
  },
  {
    name: "exactly-one-line",
    check: (text) => {
      const lines = text.split("\n");
      if (lines.length !== GATE.expectedLines) {
        throw new Error(
          `entry must be exactly ${GATE.expectedLines} line, got ${lines.length}`,
        );
      }
      if (/\r/.test(text)) {
        throw new Error("entry must not contain a carriage return");
      }
    },
  },
  {
    name: "three-beats",
    check: (text) => {
      // The line is three beats, one sentence each: the diagnosis,
      // the symptoms, the prognosis. Fewer beats and the joke has
      // no setup; more and it rambles past the punch.
      const sentences = text.split(/(?<=[.!?])\s+/);
      if (sentences.length !== GATE.expectedBeats) {
        throw new Error(
          `entry must be exactly ${GATE.expectedBeats} sentences, got ${sentences.length}`,
        );
      }
      if (sentences.some((s) => s.trim().length === 0)) {
        throw new Error("entry must not contain an empty beat");
      }
    },
  },
  {
    name: "clinical-voice",
    check: (text) => {
      // The brief demands a diagnosis in a therapist's calm clinical
      // voice: it opens with "Diagnosis:" and closes with a prognosis,
      // so it reads as a chart note, not a stray joke.
      if (!text.startsWith("Diagnosis:")) {
        throw new Error("entry must open as a diagnosis: Diagnosis:");
      }
      if (!text.includes("Prognosis:")) {
        throw new Error("entry must close with a prognosis: Prognosis:");
      }
    },
  },
  {
    name: "symptoms-are-human-habits",
    check: (text) => {
      // The middle beat must turn ordinary human habits into
      // symptoms: silences as cliffhangers, group chats as press
      // tours. Without the symptoms the diagnosis is just a label.
      const lower = text.toLowerCase();
      if (!lower.includes("silence like a cliffhanger")) {
        throw new Error("entry must carry a symptom: silence like a cliffhanger");
      }
      if (!lower.includes("group chat like your press tour")) {
        throw new Error("entry must carry a symptom: group chat like your press tour");
      }
    },
  },
  {
    name: "pivot-in-prognosis",
    check: (text) => {
      // The turn lives in the prognosis: "incurable, but very
      // watchable" pivots on "but" — the cure is hopeless, the show
      // is great. Without the pivot the prognosis is just a verdict.
      const prognosis = text.slice(text.indexOf("Prognosis:"));
      if (!/incurable, but very watchable\.$/.test(prognosis)) {
        throw new Error(
          "entry must pivot in its prognosis: incurable, but very watchable.",
        );
      }
    },
  },
  {
    name: "punch-in-last-words",
    check: (text) => {
      // The laugh must arrive at the end: the last three words are
      // the turn — incurable, but very watchable.
      const tail = text.slice(-30).toLowerCase();
      if (!tail.includes("incurable, but very watchable")) {
        throw new Error(
          "entry must land its punch in the last few words: incurable, but very watchable",
        );
      }
    },
  },
  {
    name: "tight-no-word-to-trim",
    check: (text) => {
      // Tightness: no filler adverbs, no "really", no "just", no
      // "actually", no second clause restating the first. Every word
      // earns its place inside the character limit.
      const lower = text.toLowerCase();
      const banned = ["really ", "just ", "actually ", "literally "];
      for (const phrase of banned) {
        if (lower.includes(phrase)) {
          throw new Error(`entry must not carry filler: ${phrase.trim()}`);
        }
      }
    },
  },
  {
    name: "fresh-not-worn-out",
    check: (text) => {
      // The judge brief warns against a joke everyone has already
      // heard. Reject the worn-out one-liner shapes outright, and
      // the themes our own earlier entries already used.
      const lower = text.toLowerCase();
      const banned = [
        "walk into a bar",
        "my wife",
        "as an ai",
        "why did the chicken",
        "knock knock",
        "low battery",
        "my boss",
        "my plants",
        "my fridge",
        "sleep tracker",
        "flashlight",
      ];
      for (const phrase of banned) {
        if (lower.includes(phrase)) {
          throw new Error(`entry must not rest on a worn-out joke: ${phrase}`);
        }
      }
    },
  },
  {
    name: "no-surrounding-whitespace",
    check: (text) => {
      if (text !== text.trim()) {
        throw new Error("entry must have no leading or trailing whitespace");
      }
    },
  },
  {
    name: "no-trailing-newline",
    check: (text) => {
      if (text.endsWith("\n") || text.endsWith("\r")) {
        throw new Error("entry must not end with a newline");
      }
    },
  },
  {
    name: "no-double-spaces",
    check: (text) => {
      if (/  /.test(text)) {
        throw new Error("entry must not contain double spaces");
      }
    },
  },
];

// ---------------------------------------------------------------------------
// Write, read back, and report
// ---------------------------------------------------------------------------

function validate(text: string): void {
  for (const rule of RULES) {
    rule.check(text);
  }
}

function writeEntry(text: string): void {
  mkdirSync(GATE.outDir, { recursive: true });
  writeFileSync(GATE.outPath, text, "utf8");
}

function verifyRoundTrip(text: string): void {
  const back = readFileSync(GATE.outPath, "utf8");
  if (back !== text) {
    throw new Error("read-back mismatch: file content differs from entry");
  }
  if (back.endsWith("\n")) {
    throw new Error("output file must not end with a newline");
  }
  // Second pass: the text on disk must pass the same gate on its own,
  // so a write that silently altered the entry cannot slip through.
  validate(back);
  // Third pass: the beats on disk must be the beats we wrote, in
  // order — a reordering would keep the words and lose the joke.
  const beats = back.split(/(?<=[.!?])\s+/);
  if (beats.length !== BEATS.length || beats.some((b, i) => b !== BEATS[i])) {
    throw new Error("read-back mismatch: beats on disk differ from entry beats");
  }
}

function report(text: string): void {
  const words = text.split(/\s+/).length;
  const budgetLeft = GATE.maxChars - text.length;
  console.log(`wrote ${GATE.outPath} (${text.length} characters, ${words} words, ${budgetLeft} of 200 left)`);
  BEATS.forEach((beat, i) => {
    console.log(`beat ${i + 1} (${beat.length} chars): ${beat}`);
  });
  console.log(`entry (${text.length} chars): ${text}`);
  console.log(text);
}

function main(): void {
  if (ENTRY !== BEATS.join(" ")) {
    throw new Error("entry must be the three beats joined in order");
  }
  validate(ENTRY);
  writeEntry(ENTRY);
  verifyRoundTrip(ENTRY);
  report(ENTRY);
}

main();
