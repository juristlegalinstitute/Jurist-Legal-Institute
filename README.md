# Jurist Legal Institute

The bilingual React/Tailwind source and GitHub Pages site for Jurist Legal Institute. The single-page experience uses the institutional theme, the 35-course catalogue, founder profile, verified contact details, and an enquiry flow that opens the visitor's email application.

## Main files

- `src/components/site/home.tsx` — page, English/Bangla content, catalogue search and filters, mobile navigation, and enquiry form.
- `src/styles.css` — theme tokens, typography, and responsive visual styles.
- `static/` — standalone Vite entry used to export the site for GitHub Pages.
- `public/` — photographs, profile document, favicon, and static assets.
- `vite.config.ts` and `vercel.json` — retained Vercel/TanStack application configuration.

## Local development and publishing

Run `npm ci` to install dependencies and `npm run dev` for local development. `npm run typecheck` checks TypeScript and `npm run build` checks the Vercel application build.

The repository's GitHub Pages configuration publishes from the repository root. Run `npm run publish:pages` from this directory to create the static build and copy it to that root. Commit and push to `main` to publish at the configured domain.

## Content boundaries

The course catalogue lists the supplied course names in English and Bangla. Fees, durations, eligibility, availability, additional faculty, testimonials, and article content are not fabricated. Enquiries are not stored or submitted by a backend.
