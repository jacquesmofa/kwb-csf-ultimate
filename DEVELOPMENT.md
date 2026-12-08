# Development notes: Knowledge Without Borders (KWB-CSF)

Capacity-building for non-profits and businesses in Etobicoke: strategic planning, program development, fundraising, training.

- Live domain: https://kwb-csf.com (on the official letterhead; knowledgewithoutborders.ca was removed from the code 17 Nov 2026). Email kwb.csfglobal@gmail.com, phone (437) 875-8045.
- Host: Hostinger-style path `domains/kwb-csf.com/public_html/`
- Design and audience: see `brand-dna.md`. Placeholders: `PLACEHOLDERS.md` (create it when you find one).

## Studio rules (Jacques' web studio: apply to every task)
- This site must look custom-made for this client, never like a template. Never reuse another client's palette, font pairing, layout rhythm or signature element. No generic AI layout (centered hero + 3 icon cards + testimonial slider + CTA band) unless Jacques asks for it.
- Read `brand-dna.md` in this repo before any design or content change. Items marked ❓ are not confirmed: ask, don't invent.
- Real copy and real photos only. Never invent reviews, testimonials, statistics, people or partner logos. Every placeholder goes in `PLACEHOLDERS.md`.
- Done means: `npm ci && npm run build` passes, you checked desktop and mobile yourself, alt text, AA contrast, page titles/descriptions, compressed images.
- Push to the deploy branch only after the build passes and the change is verified (pushing deploys the live site). Never commit secrets.
- Report to Jacques in plain language, no jargon, with the live link. Anything he must do himself (secrets, DNS, accounts): click-by-click steps.
- Studio stack (zero recurring cost): client's own host via GitHub Actions FTP deploy; Cloudflare free in front; images in Cloudinary or the repo; video on YouTube or Mux (store the public Playback ID, never the Asset ID); forms via Web3Forms; editing via Pages CMS + Sveltia at `/admin`. No Vercel Hobby or Netlify for client sites.
- Commits and pull requests: author is Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>. No co-author, session or tool attribution lines in commit messages or pull request descriptions (owner decision, 28 Nov 2026).

## Redesign (8 Dec 2026): what the site is now
- Rebuilt from scratch (nothing left from the Readdy export): Vite 5 + React 18 + TypeScript + Tailwind 4 + React Router 6. No i18next.
- **Two languages, two addresses**: English at `/about`, French at `/fr/about` (every page). `src/lib/i18n.tsx`: `useLang()` gives `t()` (current language), `o()` (other language, for the "echo" under titles), `to()` (link in current language). Every text in `src/content/**` is `{ "en": "...", "fr": "..." }`.
- The EN | FR switch is in the header on every page and every screen size (and in the footer and mobile menu). It goes to the same page in the other language. A French browser on an English page gets a small "Ce site est aussi en français" bar (never an automatic redirect).
- Pages: `/`, `/about`, `/approach`, `/sectors`, `/services`, `/services/<slug>` (9 pages, one per item in `services.json`), `/training`, `/policies`, `/gallery`, `/announcement` (news), `/contact`. All also under `/fr`.
- **Prerendered**: `npm run build` = client build, SSR build of `src/entry-server.tsx`, then `scripts/prerender.mjs` writes real HTML for all 38 pages (+ `404.html`) with title, description, canonical, hreflang en-CA/fr-CA, Open Graph, JSON-LD (ProfessionalService on the home page, BreadcrumbList, Service on service pages), plus `sitemap.xml` and `robots.txt`. React hydrates the HTML.
- `public/.htaccess`: /about → about.html, /fr/about → fr/about.html; unknown addresses get `404.html` with a real 404 status (no more SPA fallback).
- Photos: all in the repo, `public/media/photos/<name>.webp` (1600 px) + `<name>-sm.webp` (640 px); `src/components/Photo.tsx` serves the right size (sizes listed in `src/lib/photo-sizes.json`). `g-*` = the client's real photos (formerly on imgur), `founder-yabit` = Dr. Yabit, `s-*` = free Pexels stock (Black professionals). Logos: `public/media/brand/` (transparent, white version, globe mark). Favicons made from the globe.
- Fonts: Sora + Public Sans, self-hosted via @fontsource (latin only).
- Code: `src/Root.tsx` (routes), `src/components/` (Header with LangSwitch, Footer, Bits = PageHero/Title/SwipeRow/ContactBand/reveal, Lightbox, Photo, Icon), `src/pages/`.
- Contact form: Formspree `formspree.io/f/xvglzkwz` (in `site.json` → `formEndpoint`).

## Deploy
- No passwords, no FTP. `.github/workflows/deploy.yml`: push to `main` → `npm ci && npm run build` → `out/` saved to the `live` branch → Hostinger pulls it (hPanel > kwb-csf.com > Advanced > Git, Auto deployment) → the workflow checks kwb-csf.com shows the new build.
- Never edit the `live` branch by hand.

## Editors
- Pages CMS (`.pages.yml`) and Sveltia (`/admin/`, "Sign In Using Access Token"). Both GENERATED: `npm run cms:config` from the JSON + `scripts/cms-registry.mjs`. Never edit them by hand.
- Rule: no hard-coded visitor text in components (a few small labels excepted); new content file → registry → `npm run cms:config`.
