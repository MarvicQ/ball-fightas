# Progress

## Phase 00 — complete

- Initialized a vanilla Vite ES-module application.
- Added Matter.js and Vitest.
- Added modular source boundaries and a configuration smoke test.
- Replaced starter UI with the BALL FIGHTAS dark landing screen.
- Confirmed the test suite and production build succeed.

## Phase 01 — Core simulation

- Added a fixed-step, zero-gravity Matter.js arena with two bouncing fighters.
- Added a responsive portrait Canvas and start, pause, and restart controls.
- Added lifecycle, arena containment, and fighter collision tests.

## Combat basics

- Fighter-to-fighter contact applies damage once when contact begins; wall impacts do not.
- Health bars and a winner display reflect the round state. Restart restores health.
- Added a round-ending and restart test.
