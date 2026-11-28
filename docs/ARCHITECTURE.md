# Architecture

BALL FIGHTAS uses a layered ES-module architecture. `engine` coordinates the simulation lifecycle and configuration. Domain modules (`physics`, `combat`, `fighters`, `abilities`, and `effects`) own game behavior. Presentation and platform modules (`renderer`, `ui`, `audio`, and `export`) consume simulation state without owning combat decisions.

The intended data flow is: engine tick → physics/domain state update → renderer/UI/audio/export adapters. Matter.js is contained behind the `physics` boundary so game rules remain testable without Canvas.

The canonical video viewport is portrait 1080×1920, declared in `src/engine/config.js`.
