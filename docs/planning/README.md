# YogaFlow planning documents

Index of the authoritative design sources (Issue #6, YF-01). These files are committed as provided
and are not edited by agents.

| Document | Version | Role |
|---|---|---|
| [Lab_HW1_YogaFlow_SDD_Final.docx](Lab_HW1_YogaFlow_SDD_Final.docx) | SDD v1.0, Final Design | Requirements, scope, and terminology. Wins every conflict (DD-06). |
| [Lab3_YogaFlow_Plan.docx](Lab3_YogaFlow_Plan.docx) | Implementation Plan v1.5 (2026-11-05) | Phases, the 19 backlog items YF-01–YF-19 (Issues #6–#24), and the owner decisions in §1.4. |
| [decision-log.md](decision-log.md) | Kept current | OQ-01, D1–D9, Plan §1.4 decisions, and later owner decisions. |

Precedence: **SDD > Plan > ARCHITECTURE/POLICY > Issue text > Figma > anything else.**

Related documents:

- [ARCHITECTURE.md](../ARCHITECTURE.md): components, platform and trust boundaries.
- [POLICY.md](../POLICY.md): roles, wellness and safety language, privacy, content governance,
  accessibility.
- [ROADMAP.md](../ROADMAP.md): phases and dependencies.
- [DEVELOPMENT.md](../DEVELOPMENT.md): commands, branch workflow, merge gate, Definition of Done.
- [GitHub Project](https://github.com/users/iimpandeyy/projects/1): status and the Human Review field.
- [Figma Make prototype](https://www.figma.com/make/4hOesY7SCk5K9yLGvl4c1Q/YogaFlow-interactive-prototype?t=u23BoWOnMakzJlcW-1):
  design reference only. The SDD wins on conflict.

## Traceability example (SDD → Plan → Issue → evidence)

US-07 "Save Favorites" (SDD §3.3) → Plan Phase 3, YF-10 (storage layer) and YF-11 (Favorites) →
Issues [#15](https://github.com/iimpandeyy/YogaFlow/issues/15) and
[#16](https://github.com/iimpandeyy/YogaFlow/issues/16) → PRs #32 and #37 →
`tests/unit/favorites.test.tsx`, `tests/unit/saved-practices.test.tsx` →
[VALIDATION_REPORT.md](../VALIDATION_REPORT.md) row US-07.

## Agent guidance index

The binding agent rules are in the root [CLAUDE.md](../../CLAUDE.md). The rules every Issue repeats
are summarized here.

**SDD §2.3 non-goals (never added without an SDD change):** live video classes or one-to-one
coaching; AI-generated medical diagnosis, injury diagnosis, or treatment recommendations;
personalized medical or rehabilitation programs; wearable-device integration; payment processing,
subscriptions, or marketplace features; social networking, messaging, comments, or public profiles;
native iOS and Android apps for the MVP; real-time instructor scheduling or booking; large-scale
user-generated content uploads; automated pose correction using camera or computer vision; full
multilingual localization.

**Key requirements and design rules:**

- RC-01, wellness boundary: general wellness information only; no diagnose, treat, cure, or prevent
  claims.
- RC-02, safety language: neutral caution, and users are told to stop if a practice hurts.
- RC-04, secrets: no service-role key, password, or private credential in the repository or browser;
  only the public (publishable) key reaches the browser.
- RC-10, terminology: Yoga, Breathwork, Meditation, Favorites, Routine; difficulty
  Beginner/Intermediate/Advanced; body focus Full Body/Back/Hips/Legs/Shoulders/Core.
- RC-11, content source: AI-written or unlicensed text and images stay marked as placeholder until a
  human reviews them.
- RC-12, scope: no feature beyond the SDD MVP without a documented human decision.

**Supabase scope:** Supabase PostgreSQL holds public, read-only practice content only (RLS on,
SELECT-only public access). No Supabase Authentication, user data, or Supabase Storage.

**Open questions (SDD §7.2):**

| ID | Status |
|---|---|
| OQ-01 accounts | **Decided 2026-11-04:** Favorites and Routine use local browser storage; no accounts. |
| OQ-02 content source | **Open by design.** All content is AI-assisted and marked unreviewed until the owner's review (#22); provenance in `docs/image-provenance.json`. |
| OQ-03 Routine ordering | **Decided:** simple add and remove only; no reordering. The SDD leaves ordering optional; Plan §6 keeps drag-and-drop out unless a human approves it, and Plan §5.1 (YF-12), ARCHITECTURE §5, and every Issue #6–#24 state "no reordering" (OQ-03). |
