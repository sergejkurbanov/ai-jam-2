---
name: verify
description: Run and drive the AI jam #2 presentation and docs site (branch web) to check a change at runtime.
---

# Verify the presentation site

**Launch:** `npm --prefix slides run dev -- --port 5182 --strictPort` (in the desktop app: `preview_start` with name `slides`,
from the gitignored `.claude/launch.json`). Needs `slides/node_modules`. The finished app at `/app/index.html` is built
from `krok-6` by `npm --prefix slides run app`.

**Addresses**
- `#/slides/N/S`: slide N (from 1), build step S (from 0). Out-of-range values clamp.
- `#/doc/<instalace|kroky|tahak|lektor|zdroje>`
- `/?presenter#/slides/N`: speaker notes, synced with the deck over BroadcastChannel.

**Flows worth driving**
- Press ArrowRight from slide 1 to the end. At each step check that no text goes below `.counter` or outside `.stage`.
- Open each changed slide at its last step: a `Reveal at={n}` needs `steps: n + 1` in `slides/src/slides/index.ts`.
- Presenter at 1100x760 (the size `P` opens): do long notes need scrolling?
- `.section-tag` per slide against the slide ranges in `docs/lektor.md`.

**Gotchas**
- Browser pane screenshots can be one frame stale after a hash change. Take a throwaway screenshot first, or compare with
  `.counter` in the DOM before calling it a bug.
