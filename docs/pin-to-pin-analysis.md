# Pin-to-Pin Analysis

## Current-state audit

- The original project was a Vite + React marketing frontend with no backend runtime.
- The contact form only displayed a toast and did not persist or route lead data anywhere.
- The calculator logic was duplicated in the UI and depended on a third-party reverse-geocoding call, which made the package harder to ship as a self-contained app.
- Content such as projects, blog entries, testimonials, and company contact details lived directly inside React components, making reuse and maintenance harder.

## Full-stack package added

- A lightweight Node server now exposes JSON APIs for site config, calculator metadata, solar estimates, projects, testimonials, blog posts, and persisted contact inquiries.
- Frontend data flows now use React Query and call the local API under `/api`.
- The contact page now stores inquiries in `server/data/inquiries.json`.
- The calculator now uses one backend formula so the quick widget and detailed calculator stay consistent.
- Static JSON content is centralized under `server/data`, which makes the package easier to update without editing JSX.

## Package/runtime shape

- `server/index.js` serves the API and the built frontend.
- `scripts/dev-fullstack.mjs` starts both the API and Vite for local development.
- `scripts/create-fullstack-package.mjs` builds the frontend and assembles a runtime package under `release/sarva-solar-power-fullstack`.
- `start` runs the production server once the client bundle exists.

## Remaining verification note

- This workspace did not include an installed package manager or local `node_modules`, so the frontend build could not be executed here.
- The backend server itself can still be syntax-checked and smoke-tested with the bundled Node runtime.
