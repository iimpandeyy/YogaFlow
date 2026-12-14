# YogaFlow v1.0 validation report

SDD acceptance, safety, privacy, and scope validation (Issue #22) for the release on `main`
(`a24883f`, 2026-12-13). Each user story (US) and requirement (RC) from the SDD v1.0 has its evidence
and a result. Known limitations are in [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).

## How it was verified (2026-12-13)

| Check | Result |
|---|---|
| `dev`, `staging`, `main` | Identical trees. Promotions by PR #63 (`dev` → `staging`) and PR #64 (`staging` → `main`), each approved by the owner, with CI green on both. |
| Vercel | The `main` commit `a24883f` reports "Vercel: Deployment has completed". The production URL is behind Vercel Authentication (owner setting), so automated checks of the hosted site were not possible. |
| Unit and component tests (Vitest) | 538/538 |
| Lint, type check, production build | Pass |
| End-to-end tests (Playwright): `main` code against the live Supabase database, read-only | 107/107. One not-found smoke test timed out once and passed on rerun. |
| Page crawl at 320, 375, 768, 1280 px: 6 core screens + 41 practice details, live data (188 page loads) | HTTP 200 on every page. No horizontal overflow. Every image has an `alt` attribute and every visible image loads. Every detail page shows `<slug>.webp` and puts Safety & Caution before Instructions. Libraries list 30 Yoga, 8 Breathwork, and 3 Meditation practices. |
| axe-core WCAG 2.0/2.1/2.2 A and AA: 47 pages at 375 and 1280 px, live data | 94 page loads, 0 violations |
| Database (owner, SQL Editor, after both migrations) | 41 practices, 41 WebP images, 0 rows with the old license wording, 41 still unreviewed (`is_placeholder`). Security, 2026-12-13: RLS on; policies, `anon` and `authenticated` grants SELECT only |
| Hosted site (owner) | Works on desktop and mobile; Tree Pose page visually verified (2026-12-13) |
| Secret scan | No secret or service-role key in the repository or the client bundle |

## User stories

| ID | Result | Evidence |
|---|---|---|
| US-01 Browse Yoga Library | Pass | 30 cards with title and difficulty; every card opens its detail page (`tests/e2e/practice-catalog.spec.ts`). |
| US-02 Search Practices | Pass | Keyword search on Yoga (title and summary), no-results state with recovery (`tests/e2e/yoga-search.spec.ts`, `tests/unit/yoga-search.test.ts`). Breathwork and Meditation also have keyword search (owner decision 2026-12-10). |
| US-03 Filter Yoga Poses | Pass | Difficulty and body-focus filters, chips, Clear all restores the full list (`tests/e2e/yoga-search.spec.ts`). |
| US-04 View Practice Details | Pass | All 41 details show title, type, difficulty, steps, benefits, and caution (crawl; `tests/unit/practice-details-route.test.tsx`). |
| US-05 Browse Breathwork | Pass | 8 practices; each opens to its instructions (crawl, e2e). |
| US-06 Browse Meditation | Pass | 3 practices; each opens to its purpose and instructions (crawl, e2e). |
| US-07 Save Favorites | Pass | Save and remove from details, the Favorites list, and persistence across reload (`tests/unit/favorites.test.tsx`), plus sync to another tab through the browser storage event (`tests/unit/saved-practices.test.tsx`). The end-to-end tests cover one save (`tests/e2e/a11y.spec.ts`) and the empty Favorites screen (`tests/e2e/favorites.spec.ts`). |
| US-08 Build a Simple Routine | Pass | Three or more mixed practices, viewed together, removed, and still there after reload (`tests/unit/routine.test.tsx`). The end-to-end tests cover the empty Routine screen (`tests/e2e/routine.spec.ts`). |
| US-09 Responsive Use | Pass | No horizontal overflow at 320–1280 px on all 47 pages (crawl, `tests/e2e/a11y.spec.ts`). |
| US-10 See Clear Safety Context | Pass | Safety & Caution before the instructions on all 41 details, with stop-if-pain guidance; app-wide wellness disclaimer (crawl, `tests/unit/shell-pages.test.tsx`). |

## Requirements and design rules

| ID | Result | Evidence |
|---|---|---|
| RC-01 Wellness boundary | Pass | Medical-wording tests over all seed text (`tests/unit/seed-content.test.ts`); the disclaimer says general wellness information only. |
| RC-02 Safety language | Pass | Neutral caution on every practice; it tells users to stop and does not rely on color alone (crawl, POLICY §3). No safety text was weakened for images (Tree Pose shows an accurate illustration with the steps). |
| RC-03 Privacy minimization | Pass | No accounts, forms, analytics, or health data. Favorites and Routine store practice IDs only in `localStorage` (`tests/unit/saved-practices.test.tsx`). |
| RC-04 Authentication and secrets | Pass | No user accounts. Only the publishable key is used. No service-role or secret key in the repository or bundle. Row-level security (RLS) allows SELECT only (`supabase/migrations/`). Owner check of production 2026-12-13: RLS on, policies SELECT only, `anon` and `authenticated` grants SELECT only. Anonymous writes were last probed and rejected on 2026-12-03. |
| RC-05 Authorization | N/A | No user accounts and no server-side user data. Saved data stays in each browser. |
| RC-06 Accessibility | Pass | axe: 0 violations (94 loads); keyboard focus and labels covered by `tests/e2e/a11y.spec.ts`. |
| RC-07 Responsive design | Pass | 320–1280 px with no overflow; mobile navigation menu. |
| RC-08 Performance | Pass | WebP images (practice images at most 87,224 bytes; mobile Home hero 97,372 bytes), responsive sizes, lazy loading, Home hero preloaded, a loading state on every route (Suspense fallbacks on Home). Lighthouse 2026-12-15: Home 77/77, Yoga Library 68/75, detail 73/74 (mobile/desktop); the before-image weight was rebuilt from git history (`docs/PERFORMANCE_AND_ATTRIBUTION.md`, #20). |
| RC-09 Failure and empty states | Pass | Loading, empty, no-results, and data-unavailable states (`tests/unit/practice-components.test.tsx`, `tests/unit/retry-focus.test.tsx`). |
| RC-10 Consistent terminology | Pass | Yoga, Breathwork, Meditation, Favorites, Routine, and the fixed difficulty and body-focus values (content and component tests). |
| RC-11 Content source and attribution | Pass, as placeholder content | All text and images were created for the project with AI assistance and are recorded in `docs/image-provenance.json`. No third-party content was used. Every practice is marked unreviewed and its page says so, which the SDD allows for placeholder content. |
| RC-12 No unapproved scope | Pass | No accounts, payments, social features, diagnosis, coaching, tracking, or Routine reordering. The additions (Breathwork and Meditation search, realistic images) were owner decisions recorded in POLICY and ARCHITECTURE. |

## Release-content rule (Plan / POLICY content governance)

**Not met yet, by design:** no practice has had its final human review. All 41 rows keep
`is_placeholder = true`, each detail page says the text and visual "have not yet been reviewed by a
person", and the license line says the content is not yet approved for public release. Only the
owner can complete this review (`docs/RELEASE_CONTENT_REVIEW.md`).

## Test data and production

No automated test writes to Supabase. The app and the end-to-end tests only read data with the
publishable key, and RLS allows SELECT only. CI uses no Supabase credentials. The owner applied the
two content migrations to production by hand.
