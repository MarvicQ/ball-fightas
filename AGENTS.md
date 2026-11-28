# BALL FIGHTAS agent guide

## Working agreement

- Use ES modules, small focused modules, and explicit public APIs.
- Keep core simulation deterministic where practical; isolate rendering, audio, and export side effects.
- Use only free/open-source dependencies and original or properly licensed assets.
- Never commit credentials, generated output, `node_modules`, or local environment files.
- Preserve existing behavior, run relevant tests and the production build before committing, and update documentation for every milestone.
- Do not run destructive Git operations without explicit approval.

## Project layout

- `src/engine`: simulation lifecycle and shared configuration.
- `src/physics`: Matter.js integration and collision rules.
- `src/combat`, `src/fighters`, `src/abilities`, `src/effects`: domain systems.
- `src/renderer`, `src/ui`, `src/audio`, `src/export`: presentation and platform adapters.
- `tests`: automated tests mirroring source modules.

## Commands

`npm run dev`, `npm run build`, and `npm test` are the required development, production-build, and CI test commands.
