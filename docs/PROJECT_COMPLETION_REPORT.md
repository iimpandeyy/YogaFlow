# YogaFlow: project completion report (v1.0)

CSCI 5520 course project. Status as of 2026-12-13.

## 1. Summary

YogaFlow is a responsive web app that helps beginners discover yoga, breathwork, and meditation
practices. It gives general wellness information only, not medical advice. Version 1.0 is
deployed to production from `main`.

| Item | Status |
|---|---|
| Production URL | https://yoga-flow-nine.vercel.app (behind Vercel Authentication; access through the project owner) |
| Released commit | `main` `a24883f`, promoted by PR #63 (`dev` → `staging`) and PR #64 (`staging` → `main`), each approved by the owner |
| Deployment | Vercel status on `a24883f`: "Deployment has completed" |
| Database | Supabase PostgreSQL. Both release migrations applied by the owner: 41 practices, 41 WebP images, the new license wording, and all 41 still unreviewed |
| Content | 41 AI-assisted practices, not yet reviewed by a person. Every practice page says so |

## 2. Implemented features (SDD MVP)

- **Home:** introduction, links to the three categories with practice counts, and a Routine preview.
- **Yoga Library (30 practices):** cards with title, difficulty, and body focus; keyword search;
  difficulty and body-focus filters with chips, a result count, Clear all, and a no-results state.
- **Breathwork (8) and Meditation (3) libraries:** cards and keyword search (owner decision
  2026-12-10).
- **Practice details (41):** title, type, difficulty, body focus, summary, Safety & Caution
  **before** the steps (with stop-if-pain guidance), steps, benefits, source, and license.
  The page says the text and visual were created with AI and have not yet been reviewed by a person.
- **Favorites:** save and remove from a detail page; a Favorites list; saved in this browser only.
- **Routine:** add and remove practices of any type, shown as an ordered list; saved in this
  browser only.
- **Wellness disclaimer** on every page; loading, empty, no-results, not-found, and data-unavailable
  states; responsive layout from 320 px; WCAG 2.2 AA.
- **Images:** a realistic WebP image for every practice (owner-generated, provenance in
  `docs/image-provenance.json`). Tree Pose's photo is decorative, and an accurate illustration is
  shown with its steps.

Out of scope by design (SDD §2.3): accounts, server-side user data, payments, social features,
tracking, medical advice, and Routine reordering.

## 3. Architecture

```
Browser (localStorage: Favorites/Routine as practice IDs)
   │  HTML/JS
   ▼
Next.js 16 App Router + React 19 + Tailwind CSS 4 (TypeScript), hosted on Vercel
   │  data-access layer (lib/content) with the publishable key
   ▼
Supabase PostgreSQL: public.practices, RLS on, SELECT-only public access
```

- Screens read content only through the data-access layer. Static images are repository assets.
- No Supabase Auth, no Supabase Storage, no service-role key in the app or repository.
- Content changes are SQL migrations in `supabase/migrations/`, kept in sync with the seed by unit
  tests. Only the owner applies them, from the SQL Editor (`docs/SUPABASE_SETUP.md`).
- Delivery: `aidev/*` → PR → `dev` (merge gate: CI green and QA PASS) → owner-approved PR →
  `staging` → owner-approved PR → `main` → Vercel. GitHub rulesets block force-push and deletion and
  require the owner's approval for `staging` and `main`.

Details: [ARCHITECTURE.md](ARCHITECTURE.md), [POLICY.md](POLICY.md).

## 4. Test results (2026-12-13)

| Check | Result |
|---|---|
| Unit and component tests (Vitest, 22 files) | 538/538 |
| Lint (ESLint and Prettier), type check, production build | Pass, locally and in CI |
| End-to-end tests (Playwright): `main` code against the live database, read-only | 107/107 (one timing flake passed on rerun) |
| Page crawl: 47 pages × 320/375/768/1280 px, live data | 188 loads: all HTTP 200, no horizontal overflow, all visible images load, caution before steps on all 41 details |
| Accessibility (axe-core, WCAG 2.0–2.2 A/AA): 47 pages × 2 widths | 94 loads, 0 violations |
| Secret scan (repository and client bundle) | Clean |
| SDD user stories US-01–US-10 | All pass |
| SDD rules RC-01–RC-12 | Pass. RC-05 N/A (no accounts); RC-08 passes with gaps (#20) |

Full mapping: [VALIDATION_REPORT.md](VALIDATION_REPORT.md). Limitations:
[KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).

## 5. Manual verification by the owner

Results the owner reported on 2026-12-13 for the production site (signed in, because Vercel
Authentication stays on) and the production database:

| Check | Owner result |
|---|---|
| Deployed site on desktop and mobile | Works |
| `/yoga/tree-pose` | Visually verified: the photo is at the top and the illustration sits above the steps |
| `public.practices` row-level security (`relrowsecurity`) | true |
| Database policies (`pg_policies`) | SELECT only |
| `anon` and `authenticated` table grants | SELECT only |
| Practices / WebP images | 41 / 41 |

Still to confirm before closing Issue #23 ("the three flows work on the deployed site, mobile and
desktop"; "README contains the deployed URL"):

- [ ] On the deployed site, the three SDD flows explicitly:
      (1) Yoga search, a difficulty filter, Clear all, then a practice page with Safety & Caution
      before the steps;
      (2) save a practice to Favorites, reload, and it is still there;
      (3) add three practices to Routine, reload, and they are still there.
      Mark these if the owner's "works on desktop and mobile" check already covered them.
- [ ] An unknown address shows the not-found page with a way back to Home.
- [ ] The README with the deployed URL is on `dev`. It reaches `main` only after the owner promotes
      `dev` → `staging` → `main` (documentation only).
- [ ] Decide how graders reach the protected site (Vercel access or a share link).

## 6. Open items

- **Content review (#22):** all 41 practices are unreviewed (`is_placeholder = true`). This is the
  accurate status and the site shows it. Only the owner can review the content
  (`docs/RELEASE_CONTENT_REVIEW.md`).
- **Not blocking:** #6 (planning-docs index and decision log), #20 (media and loading optimization follow-ups: Lighthouse scores and the before-image page weight not recorded; attribution audit),
  #21 (end-to-end tests not in CI), #46 (agent guard-hook gaps), #59 (brief overflow of the loading
  placeholder at 320 px).
- `README.md`, `VALIDATION_REPORT.md`, `KNOWN_LIMITATIONS.md`, and this report are on `dev`. They
  reach `main` only if the owner promotes again.
