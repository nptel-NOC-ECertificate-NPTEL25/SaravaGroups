# Sarva Solar Power Full-Stack Package

This project is now structured as a lightweight full-stack package:

- `src/` contains the React frontend.
- `server/` contains the Node API and packaged runtime server.
- `server/data/` contains editable JSON content for company info, calculator metadata, projects, testimonials, blog posts, and stored inquiries.
- `scripts/dev-fullstack.mjs` starts the frontend and backend together.
- `scripts/create-fullstack-package.mjs` builds the frontend and assembles a deployable runtime folder.

## API surface

- `GET /api/health`
- `GET /api/site-config`
- `GET /api/calculator/meta`
- `GET /api/calculator/estimate?bill=3000&city=Bangalore`
- `GET /api/projects`
- `GET /api/testimonials`
- `GET /api/blog-posts`
- `GET /api/inquiries`
- `POST /api/inquiries`

## Local development

1. Install project dependencies with your preferred Node package manager.
2. Run `npm run dev` to start the API and Vite together.
3. Open the Vite app on `http://localhost:8080`.

## Production flow

1. Build the client with `npm run build`.
2. Start the full-stack runtime with `npm run start`.
3. Optionally create a packaged runtime folder with `npm run build:package`.

## Notes

- Environment variables are documented in [.env.example](/C:/Users/kurum/Documents/Codex/2026-04-19-files-mentioned-by-the-user-sarva/sarva-solar-power-main/.env.example).
- The architecture audit is documented in [docs/pin-to-pin-analysis.md](/C:/Users/kurum/Documents/Codex/2026-04-19-files-mentioned-by-the-user-sarva/sarva-solar-power-main/docs/pin-to-pin-analysis.md).
