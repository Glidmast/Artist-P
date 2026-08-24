# Artanumis

This repository contains the Artanumis website, a React + Vite frontend for contemporary art, cultural curation, collector experiences, and hospitality partnerships. The repository name remains `Artist-P` for compatibility with its origin; the public-facing brand is Artanumis and the production domain is `https://artanumis.com`.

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
- `public/images/artworks/` — Original artwork photography displayed in the gallery.
- `public/images/threshold/` — Threshold event photographs, credited to Friends of Artanumis.
- `netlify.toml` — Netlify build settings and SPA redirect rules.

## Deployment files

- `public/robots.txt` — Search engine crawler instructions.
- `public/sitemap.xml` — Static sitemap of site routes.
- `public/llms.txt` — Discovery guidance for automated readers.

## Notes

- The app uses React Router for client-side routing.
- Netlify SPA routing is configured in `netlify.toml`.
- The contact form includes a static Netlify Forms blueprint, honeypot protection, and dedicated artwork, hospitality, and cultural inquiry categories.
- The privacy notice requires owner approval and attorney review before public launch.
- No payment integration is enabled.
- `public/robots.txt` and `public/sitemap.xml` use the production domain `https://artanumis.com`.
- Enable Netlify form detection and verify a live inquiry before public launch.
- Netlify runs lint and type checks before building the production bundle.
- The `/artists` address redirects to the canonical `/artist` page.
- The previous `/about` address redirects to the founder page.
- The previous `/threshold` address redirects to the public Events page.
- Artwork and Threshold image details are maintained in `src/content/siteContent.js`.
