# Where Was I? Neurospicy Knitting Navigator 🧭

**Find your place, remember your count, and see the next tiny step.**

A tiny prototype knitting guide built for ADHD and neurodivergent beginners —
people who can do the motions but get stuck on instructions, counting,
keeping their place, starting, or restarting.

Knitting only for now. DIY joins the title later, when it's ready to be
more than knitting help.

## What it does

- **Adaptive Loopy (v0.3.0)** — home asks "What are we making?" and shows
  one exact next step for the current project. A one-question-at-a-time
  wizard takes project type, recipient size, yarn weight, needle, strands,
  stitch pattern, fit, handedness, yarn amount, and closure, then Loopy
  calculates tail length, cast-on/body loops, relaxed + stretched width,
  shaping rows, target/finished length, estimated rows, and yarn for one
  and for the pair/set. Checkpoints recalculate from real rows/height/loops
  and warn about fit before toe/bind-off/seam. Rescue gives an exact fix
  from expected vs actual count and stage. Old projects, settings, voice
  preferences, and backups migrate forward.

- **Brain setup** — handedness (steps worded for your hands), detail level,
  text size, calm or playful encouragement. Defaults work immediately.
- **Project picker** — Slipper Socks, Mug Cozy, Simple Hat, each with
  supplies, session estimates, and a **Frustration Forecast** (counting /
  repetition / precision / pause-ability) instead of a generic difficulty label.
- **One tiny step at a time** — plain language, stitches spelled out
  (knit 1, knit 2, purl 1, purl 2), count before/after, what it should
  look like, and measurement checkpoints.
- **Counters** — big row and loop counters with tally marks.
- **Park it / Pick it back up** — saves project, step, counters, and notes
  on-device so you can wander off and return days later.
- **Oops Rescue** — extra loops, lost counts, dropped stitches, mystery
  messes. Calm fixes, save-the-work first, no shame.
- **Finish checklist** — good-enough and finished beats perfect and parked.
- **My Real Projects (v0.2)** — add your actual projects with yarn, needles,
  targets, current row/loops/height, next-step note, and a photo. Clone
  sock 1 into sock 2. An editable example of Dyane's current sock can be
  added with one tap.
- **Stitch-by-stitch mode (v0.2)** — one giant stitch at a time
  (knit 1, knit 2, purl 1, purl 2), repeat/row tracking, undo, exact
  park/resume, and row-complete touch-count checkpoints.
- **Hands-free voice (v0.2, improved v0.2.2)** — say "next", "next four",
  "knit" / "purl", "undo", "park it", "where am I", or "help". Loopy's
  voice can be chosen from the voices actually on the device, previewed,
  and adjusted for pitch and speed (recommended: warmer/lower, slightly
  slower). Reply modes: off, next stitch only, next stitch + checkpoints,
  or chatty. No audio is recorded or saved by the app; recognition may
  use the device/browser speech service.
- **Visual how-tos (v0.2)** — labelled diagrams and plain steps for slip
  knot, cast-on/tail length, knit, purl, yarn-between-tips, knit 2
  together, bind off, and seaming/tacking.
- **Draft-safe project editing (v0.2.1)** — adding, replacing, or removing
  a project photo never erases typed details; the form autosaves as a
  draft and is restored after accidental navigation or reload.
- **Backup & restore (v0.2)** — export/import one JSON file with settings,
  projects (including photos), counters, and exact stitch place.

Mascot: **Loopy**, a teal-and-purple yarn ball with a compass rose who
points you to the next stitch.

## Tech

Single-page static app (`index.html` + `manifest.webmanifest` + `sw.js`),
no accounts, no payments, no tracking. Progress saves in `localStorage`
on the device. The service worker is network-first so updates land on
next open; cache is only an offline fallback.

## Run locally

```sh
python3 -m http.server 8766 --directory .
# open http://localhost:8766/
```

Version: v0.3.0
