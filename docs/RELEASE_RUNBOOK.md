# YogaFlow release runbook (v1.0)

The steps to take the release in PR #62 from `dev` to production. Every step marked **Owner** is
done by the project owner (`iimpandeyy`); AiDev never applies database changes, opens or merges
pull requests into `staging` or `main`, or deploys (CLAUDE.md §3).

## Order and why

1. Merge PR #62 into `dev`.
2. Promote `dev` → `staging` → `main` (Vercel deploys `main` to production).
3. **Then** apply the two database migrations.

The image migration points every practice at a `.webp` file. Apply it only after the site that
reads that database serves those files; before that, practice images would not load. The SVG
illustrations stay in the repository, so a site deployed with this release also works before the
migration (it shows the illustrations). The content migration changes only text, so it can run any
time after the image migration.

## 1. Merge PR #62 into `dev`

- **Owner:** reply "approve merge of #62".
- **AiDev:** confirms CI is green and the merge gate comment is posted
  (`docs/DEVELOPMENT.md` §3), marks the PR ready, and merges it.

## 2. Promote `dev` → `staging`

- **Owner:** on GitHub, open a pull request from `dev` into `staging`, review it, approve it, and
  merge it. If Vercel builds preview deployments, open the preview for `staging` and click
  through Home, Yoga, Breathwork, Meditation, one practice of each kind, Favorites, and Routine.

## 3. Promote `staging` → `main` (production deploy)

- **Owner:** open a pull request from `staging` into `main`, approve it, and merge it.
- **Owner, Vercel:** check that the production deployment finished (Vercel project →
  **Deployments**). If the environment variables are not set yet, set
  `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for Production
  (`docs/SUPABASE_SETUP.md` §5) and redeploy.

## 4. Apply the two migrations (Supabase SQL Editor)

Run each file **whole**, in this order, on the **test project first**, then on the project the
production site uses. Each runs in one transaction and is safe to re-run. Details and rollback:
`docs/SUPABASE_SETUP.md` ("Pending: practice images", "Pending: content corrections").

| Order | File | Before check | After check |
|---|---|---|---|
| 1 | `supabase/migrations/20261209000000_practice_images.sql` | `select count(*) filter (where image_path like '%.svg') as svg, count(*) filter (where image_path like '%.webp') as webp from public.practices;` → `svg 41, webp 0` | same query → `svg 0, webp 41` |
| 2 | `supabase/migrations/20261213000000_content_corrections.sql` | `select count(*) from public.practices where license like 'Placeholder:%';` → `41` | same query → `0`; `select count(*) from public.practices where is_placeholder;` → `41` |

How to run one file: Supabase dashboard → your project → **SQL Editor** → **New query** → paste
the whole file → **Run** → run the "after" check.

Rollback, if needed: run `supabase/rollbacks/20261213000000_content_corrections_rollback.sql`
and/or `supabase/rollbacks/20261209000000_practice_images_rollback.sql` the same way. They change
different columns, so either can be rolled back alone.

## 5. Check production

- **Owner:** open the production site. Check Home, a Yoga practice (for example `/yoga/tree-pose`:
  photo at the top, illustration with the steps), a Breathwork and a Meditation practice,
  Favorites, and Routine. Practice pages show the realistic images.
- **AiDev (on request):** runs the read-only checks against the production URL and reports.

## Content status at launch

All 41 practices are still `is_placeholder = true`. Each practice page says the text and visual
were created with AI and not yet reviewed by a person, and the license line says the content is
not yet approved for public release. This is the accurate status. After you review practices, AiDev
prepares a content migration that marks the ones you name as reviewed.
