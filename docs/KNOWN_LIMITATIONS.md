# YogaFlow v1.0 known limitations

Known limitations of the release on `main` (2026-12-13), as required by Issue #24. None is a
critical defect. Validation results are in [VALIDATION_REPORT.md](VALIDATION_REPORT.md).

## Content

- **No final human review yet.** All 41 practices are AI-assisted placeholder content
  (`is_placeholder = true`). Every detail page says so, and the license line reads "Not yet approved
  for public release". The owner's checklist is `docs/RELEASE_CONTENT_REVIEW.md`.
- **Some photos differ from their steps.** Tree Pose's photo shows the foot at the knee, so the
  photo is decorative and an accurate illustration is shown with the steps. Cobra Pose (forearms on
  the mat), Seated Forward Fold (sitting tall, no fold), and Reclined Bound Angle (one knee lowered)
  differ in details that do not affect safety. All decisions are the owner's (2026-12-13).
- **Image provenance.** The images were made with OpenAI ChatGPT image generation. Prompts were not
  recorded, and for the 2026-12-09 set the actual generation date is not known (the intake date is
  recorded instead).

## Product scope (by design, SDD MVP)

- Favorites and Routine are saved only in the current browser (`localStorage`). They do not sync
  between devices and are lost if site data is cleared.
- Routine items cannot be reordered. There are no accounts, timers, or progress tracking.

## Deployment and testing

- The production site is behind Vercel Authentication (owner setting), so visitors need Vercel
  access. Automated checks of the hosted site were not possible; the owner checked it on
  desktop and mobile (2026-12-13). The same `main` code was verified
  locally against the live database (VALIDATION_REPORT).
- CI runs the end-to-end tests against a read-only local stand-in seeded from the repository (#21), not against a hosted Supabase test project. Checks against the live database are run by hand.
- Anonymous write rejection was last probed on 2026-12-03 (`npm run verify:supabase`). On 2026-12-13
  the owner confirmed in production that RLS is on and only SELECT is allowed. This release
  checked the database read-only, and its migrations change only content.

## Open follow-up Issues

- #59: the practice-detail loading placeholder can overflow briefly at 320 px while loading.
- #46: known gaps in the agent guard hook (development tooling only).
- Performance (#20, `docs/PERFORMANCE_AND_ATTRIBUTION.md`): Lighthouse 68–77 on a local build; scores are held back by JavaScript start-up time (Total Blocking Time), and the Tree Pose page on desktop has a layout shift of 0.275 (the footer moving as content streams in). The /yoga page weight before the realistic images was not measured at the time; its image weight was rebuilt from git history.
- Next.js suggests `loading="eager"` for the Yoga Library hero image (a performance hint only).
