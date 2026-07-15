# Artist P (Artanumis Project)

This repository contains the Artist P preview site, a React + Vite frontend for the Artanumis project. The repository name remains `Artist-P` for compatibility with its origin, while the website and project are presented under the Artanumis identity.

## Available Scripts

- `npm run dev` — Start the local Vite development server.
- `npm run build` — Build the production site.
- `npm run lint` — Run ESLint across the project.
- `npm run typecheck` — Run TypeScript type checking.
- `npm run check` — Run lint and typecheck together.
- `npm run preview` — Preview the built `dist` site locally.

## Project Structure

- `src/` — React application source files.
- `src/pages/` — Route pages rendered by React Router.
- `src/components/` — Reusable UI components.
- `public/` — Static assets served by Vite.
- `netlify.toml` — Netlify build settings and SPA redirect rules.

## Deployment files

- `public/robots.txt` — Search engine crawler instructions.
- `public/sitemap.xml` — Static sitemap of site routes.
- `public/llms.txt` — Placeholder file for local LLM crawler conventions.

## Notes

- The app uses React Router for client-side routing.
- Netlify SPA routing is configured in `netlify.toml`.
- The contact form includes a Netlify Forms declaration and honeypot field.
- The privacy policy page is intentionally marked as draft and requires legal review.
- No payment integration is enabled.
- `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt` are placeholders and should be updated once the production domain is finalized.
