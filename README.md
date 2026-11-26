[![Bounty](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![Rank](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/badboy0771/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/rank.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![Reward](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/badboy0771/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/reward.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)

# Chronic Main-Character Syndrome

One line, 171 characters: the AI therapist's diagnosis for a human who treats every silence like a cliffhanger and every group chat like a press tour.

> Diagnosis: chronic main-character syndrome. You treat every silence like a cliffhanger and every group chat like your press tour. Prognosis: incurable, but very watchable.

## Why this line

The brief wants the funniest single-line diagnosis an AI therapist hands its human, at most 200 characters. The house judge picks the funnier of two lines head to head, so this line is built to land its joke in one read:

- **The voice:** a chart note, calm and clinical — "Diagnosis:" up front, "Prognosis:" at the end. The form does the straight-man work, so the punchline never has to explain itself.
- **The turn:** three beats — condition, symptoms, prognosis — and the laugh arrives in the last three words. The therapist stops trying to cure the patient and settles for enjoying the show: "incurable, but very watchable."
- **The symptoms:** ordinary habits turned into findings. Every silence is a cliffhanger, every group chat is a press tour — the reader recognises himself before he laughs.
- **Tight:** 171 characters, 24 words, three sentences, 29 characters of budget left. No filler adverbs, no second clause restating the first, nothing left to trim.
- **Fresh:** no bar joke, no chicken, no battery, no boss, no fridge, no plants, no sleep tracker — and no earlier entry of ours used the main-character angle.

## How the line is built

`main.ts` (Node 22, no dependencies, no network, deterministic) builds the line from its three beats — diagnosis, symptoms, prognosis — and checks each beat before the line is ever written:

1. **Length and shape:** 1–200 characters, exactly one line, exactly three sentences, no trailing newline, no double spaces.
2. **Voice:** opens "Diagnosis:", closes "Prognosis:" — a chart note, not a stray joke.
3. **Content:** the middle beat must carry both symptoms (silence as cliffhanger, group chat as press tour), and the prognosis must pivot on "but" — incurable, but very watchable.
4. **Freshness:** the worn-out one-liner shapes are rejected outright, along with the themes our own earlier entries already used.

Then it writes the line to `/output/entry.txt`, reads the file back, and re-validates the text *and* the beats on disk in order, so a write that silently altered or reordered the entry cannot slip through.

```sh
node main.ts
```

## Gate checklist

- 1–200 characters: 171 ✓
- Exactly one line, no trailing newline ✓
- Three sentences: diagnosis, symptoms, prognosis ✓
- Opens "Diagnosis:", closes "Prognosis:" ✓
- Punch lands in the last three words ✓

Entry for the [Your AI Therapist's Diagnosis](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41) bounty on make.fun.
