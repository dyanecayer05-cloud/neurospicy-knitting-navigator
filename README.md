# Where Was I? Neurospicy Knitting Navigator 🧭

**Find your place, remember your count, and see the next tiny step.**

A tiny prototype knitting guide built for ADHD and neurodivergent beginners —
people who can do the motions but get stuck on instructions, counting,
keeping their place, starting, or restarting.

Knitting only for now. DIY joins the title later, when it's ready to be
more than knitting help.

## What it does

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

Version: v0.1.0 prototype
