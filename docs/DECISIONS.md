# Decisions

## 2026-11-28 — Vanilla Vite foundation

Use Vite's vanilla JavaScript template. The simulation does not require a framework at this stage, keeping the runtime lightweight for Canvas-centric work.

## 2026-11-28 — Matter.js for physics

Use Matter.js as the open-source 2D physics dependency, contained within `src/physics`.

## 2026-11-28 — Portrait-first viewport

Use 1080×1920 as the canonical simulation viewport to target YouTube Shorts and TikTok.

## 2026-11-28 — Fixed-step simulation

Advance Matter.js at 60 fixed steps per simulated second. Browser frames schedule updates and rendering; elapsed time is capped after long interruptions.

## 2026-11-28 — Initial combat tuning

Both fighters begin with 100 health. Each new fighter contact costs red 8 health and blue 10 health. These provisional values make the fixed initial matchup produce a winner; restart begins a fresh round.
