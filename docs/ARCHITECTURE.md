# Architecture

BALL FIGHTAS uses a layered ES-module architecture. `engine` coordinates the simulation lifecycle and configuration. Domain modules (`physics`, `combat`, `fighters`, `abilities`, and `effects`) own game behavior. Presentation and platform modules (`renderer`, `ui`, `audio`, and `export`) consume simulation state without owning combat decisions.

The intended data flow is: engine tick → physics/domain state update → renderer/UI/audio/export adapters. Matter.js is contained behind the `physics` boundary so game rules remain testable without Canvas.

The canonical video viewport is portrait 1080×1920, declared in `src/engine/config.js`.

The browser schedules frames while the simulation advances in fixed 60 Hz steps. The physics world owns Matter.js bodies and exposes snapshots; the Canvas renderer reads those snapshots. Pausing stops stepping, and restarting constructs a fresh world.

The physics world reports new fighter contacts to the simulation. The simulation owns health and round outcome; the UI reads those values from snapshots.
