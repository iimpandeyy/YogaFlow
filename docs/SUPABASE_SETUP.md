# Supabase Setup (project owner)

> **Who runs this:** the human project owner only. AI agents prepare these files but never apply them
> to any Supabase project (POLICY §6, content governance).
> **Issue:** #8 (YF-03). **Files:** `supabase/migrations/20261120000000_practice_content.sql`, `supabase/seed.sql`.

YogaFlow reads public practice content from one Supabase PostgreSQL table, `public.practices`.
Row-level security (RLS) is on, and the public can only read (SELECT). The app uses only the project
URL and the **publishable key** (public by design; it acts as the anonymous `anon` role). No Supabase Authentication, no Storage, no user data.

This guide sets up the **main content project** that the app reads from. The separate, seeded Supabase
**test project** used by end-to-end tests is configured later, in Issue #21. Do not use this project for
automated tests.

## 1. Create the Supabase project

1. Sign in at <https://supabase.com/dashboard> and choose **New project**.
2. Pick a name (for example `yogaflow`), a region close to your users, and a strong database password.
   Keep the password in your password manager. YogaFlow never needs it.
3. Wait until the project finishes provisioning.

## 2. Run the migration (creates the table and RLS)

1. In the project, open **SQL Editor** → **New query**.
2. Open `supabase/migrations/20261120000000_practice_content.sql` from the repository, copy **all** of it,
   and paste it into the editor.
3. Read it, then click **Run**. It should finish with "Success. No rows returned".

## 3. Run the seed (loads the 41 practices)

1. Open a **new** query in the SQL Editor.
2. Copy all of `supabase/seed.sql` and paste it in. Click **Run**.
3. Optional check in the editor: `select type, count(*) from public.practices group by type;`
   should show Yoga 30, Breathwork 8, Meditation 3 (owner decision 2026-12-03 amends the original
   Plan D4 library of 6 Yoga, 3 Breathwork, 3 Meditation; #50, #51).

The seed is safe to run again: it updates existing rows by slug. Every seed practice is AI-written draft
content with `is_placeholder = true`. It must be human-reviewed before the course release.

Do not edit seed content in the editor. Change `supabase/seed/practices.json` in the repository, run
`npm run seed:generate` to rebuild `supabase/seed.sql`, get it reviewed, and run the new `seed.sql`.

### Later content migrations

Content-only migrations added after the first one (for example
`supabase/migrations/20261202000000_practice_image_alt.sql`, which sets descriptive image alt text, #40)
are applied the same way: paste the file into a new SQL Editor query and click **Run**, test project
first, then production. Re-running the current `supabase/seed.sql` gives the same result. A fresh setup
that runs the current `seed.sql` already includes these changes. Check with
`select slug, image_alt from public.practices order by slug;`. Only the project owner applies them.

The library expansion (owner decision 2026-12-03) adds two more content-only migrations. Each
inserts new practices (upsert by slug) and changes no schema, policy, or privilege:

1. `supabase/migrations/20261203000000_yoga_library_expansion.sql` (#50): the 24 new Yoga practices.
2. `supabase/migrations/20261203000100_breathwork_library_expansion.sql` (#51): the 5 new
   Breathwork practices.

The two are independent of each other and can be applied in either order. The owner applied both to
live Supabase on 2026-12-03. With both applied,
`select type, count(*) from public.practices group by type;` shows Yoga 30, Breathwork 8,
Meditation 3, and `npm run verify:supabase` passes.

#### Pending: practice images (`20261209000000_practice_images.sql`, #56)

**Proposed, not applied.** Only the owner reviews and applies it. It points all 41 practices at
their WebP images in `public/images/practices/` and updates `image_alt` and `image_attribution`. It
sets only those three columns: no schema, policy, or privilege change, and `is_placeholder` and every
practice text column stay as they are. It runs in one transaction (`begin` … `commit`) and is safe to
re-run. `supabase/seed.sql` and `supabase/seed/practices.json` already carry the same values, and a
unit test keeps the three in sync.

Apply it only after the release pull request that adds the WebP files is approved (the old SVGs stay
in the repository, so the live site keeps working before and after). Four practice images
(`tree-pose`, `seated-forward-fold`, `reclined-bound-angle`, and `cobra-pose`, whose interim
2026-12-13 image shows a Sphinx-like shape) are still due to be replaced first, which also changes
their alt text in this file; apply the updated file. (`extended-side-angle` already uses the
owner's 2026-12-13 replacement.) Steps:

1. Before: `select count(*) filter (where image_path like '%.svg') as svg, count(*) filter (where image_path like '%.webp') as webp from public.practices;`
   should show `svg = 41`, `webp = 0`.
2. Paste the whole file into a new SQL Editor query and click **Run** (test project first, then
   production).
3. After: the same query shows `svg = 0`, `webp = 41`;
   `select count(*) from public.practices where is_placeholder;` still shows 41; and
   `npm run verify:supabase` passes.

**Not final yet:** the four rows above change when matching images arrive
(`docs/RELEASE_CONTENT_REVIEW.md` section B); the other 37 rows are final. Apply only the final
version.

Rollback: run the proposed `supabase/rollbacks/20261209000000_practice_images_rollback.sql` the same
way. It restores the previous `.svg` `image_path`, `image_alt`, and `image_attribution` for all 41
rows and touches nothing else. Do not re-run the earlier expansion migrations to roll back: they are
upserts that would also reset practice text and `is_placeholder`.

#### Pending: content corrections (`20261213000000_content_corrections.sql`)

**Proposed, not applied.** Only the owner reviews and applies it, **after** the practice-images
migration above. It applies the text corrections the owner accepted on 2026-12-13, subject to final
human review (`docs/RELEASE_CONTENT_REVIEW.md` sections B, D, and F), including the source line
"Created for the YogaFlow course project with AI assistance.": 41 `update` statements that set only the
changed text columns (`summary`, `caution`, `instructions`, `benefits`, `source`, `license`). No
schema, policy, or privilege change; `is_placeholder` stays `true` on every row. One transaction,
safe to re-run, and kept in sync with the seed by a unit test. Steps:

1. Before: `select count(*) from public.practices where license like 'Placeholder:%';` shows 41.
2. Paste the whole file into a new SQL Editor query and click **Run** (test project first, then
   production).
3. After: the same query shows 0;
   `select count(*) from public.practices where license like 'Not yet approved for public release%';`
   shows 41; `select count(*) from public.practices where is_placeholder;` still shows 41.

Rollback: run the proposed `supabase/rollbacks/20261213000000_content_corrections_rollback.sql` the
same way. It restores the previous values of exactly those columns and touches nothing else. The
two pending migrations change different columns, so either can be rolled back on its own. Do not
re-run the earlier expansion migrations: their upserts would revert this text too.

## 4. Find the two values

In the Supabase dashboard, open **Project Settings** → **API** (or **Data API** / **API Keys**):

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | **Project URL** |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | **API Keys** → the **Publishable key** (starts with `sb_publishable_`). Do not use the legacy anon key or any secret key. |

These two values are **public by design**: they reach the browser, and RLS keeps the data read-only.
They still must **never be committed** to this public repository or pasted into Issues or PRs.

> **Never use a secret key (`sb_secret_…`) or the legacy service_role key**. It bypasses RLS. It must not go into
> `.env.local`, Vercel, the repository, or any browser code.

## 5. Place the values

**Local development:** create a file named `.env.local` in the repository root (next to `package.json`)
and type or paste the two values into it yourself. It is ignored by git. AI agents never read, write,
or print this file or its values. You can copy `.env.example` as a starting point:

```sh
NEXT_PUBLIC_SUPABASE_URL=<your Project URL>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your publishable key>
```

**Vercel:** open the Vercel project → **Settings** → **Environment Variables**, and add the same two
names with their values for the environments you deploy (Production, and Preview if you use it).
Then redeploy so the new values take effect: Vercel project → **Deployments** → on the latest
deployment, open the **⋯** menu → **Redeploy**.

## 6. Verify

From the repository root, run:

```sh
npm run verify:supabase
```

It loads `.env.local` if present, uses only the publishable key, and never prints the URL, the key, or any
other environment value. Expected output:

```
1. Practice counts (read with the publishable key)
   PASS Yoga: 30 rows
   PASS Breathwork: 8 rows
   PASS Meditation: 3 rows
2. Anonymous write attempts (must be rejected by privileges / RLS)
   PASS insert rejected (42501: permission denied for table practices)
   PASS update rejected (42501: permission denied for table practices)
   PASS delete rejected (42501: permission denied for table practices)

Result: PASS
```

The exact rejection messages may differ. What matters is that every write is rejected with a
**permission** error (code `42501`). The probes use the slug `__verify_probe__` and an invalid type, so a
probe row can never be stored while the migration's constraints exist.

How to read a FAIL:

- **"writes are NOT blocked; only a constraint stopped the row"** (code `23514`): the anon role can
  insert. Only the CHECK constraints stopped the probe. Re-run the migration (it sets up RLS and the
  SELECT-only grants) and verify again.
- **"only a helper-function privilege stopped it"**: the anon role can insert and RLS let the write
  through. Re-run the migration and verify again.
- **"insert was ACCEPTED"**, or **"the write privilege exists"** for update/delete: public writes are
  not blocked. Re-run the migration and verify again.
- **"inconclusive"**: the request failed for another reason (for example, network or a wrong URL).
  Fix that and run the check again.

If a probe row was ever stored, remove it in the SQL Editor:

```sql
delete from public.practices where slug = '__verify_probe__';
```

This check is run by the owner only. It is never run in CI, and automated tests never connect to the
production Supabase project.

## Troubleshooting

- **"Missing environment variable(s)"**: `.env.local` is missing, is not in the repository root, or a
  name is misspelled.
- **Counts are 0**: the seed has not been run, or it ran in a different project.
- **"relation public.practices does not exist"**: run the migration (step 2) before the seed.
