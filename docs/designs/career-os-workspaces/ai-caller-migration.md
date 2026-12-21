# AiService / skill_render / ai_run caller migration

Design-only. Documents how today’s split `renderSkill` → `ai_run` path migrates to the gated
dispatch model without leaving a bypassable interim.

## Current call pattern (observed on `main`)

1. Application code injects `AiService` (`libs/data/src/lib/services/ai.service.ts`).
2. `renderSkill(name, context)` → Tauri `skill_render` → Rust skill Markdown render.
3. Caller builds `AiRequest` with the returned `systemPrompt` / `userPrompt` (and optional
   `cacheablePrefix`) and calls `AiService.run` → Tauri `ai_run`.
4. `ai_run` dispatches to HTTP API or CLI **without** re-checking skill, workspace, context pack,
   provider class, or egress consent against the rendered payload.

That split is the bypass surface: any code that can invoke `ai_run` can supply arbitrary prompts.

## Known production callers (migrate all)

Application-layer (non-exhaustive inventory for cutover checklists; implementation PR must re-grep):

| Area                       | Representative callers                                                                                       | Skills used (examples)                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Documents / CV             | `cv-import.store`, `cv-draft.service`, `cv-generate.store`, `cv-regeneration.store`, `cv-gap-dialog.service` | `cv-import`, `cv-generate-baseline`, `cv-gap-analysis`                                           |
| Documents / Cover letter   | `cover-letter-ai.store`, `cover-letter-generate.store`, `cover-letter-tailor.service`                        | `cover-letter-generate`, `cover-letter-tailor`                                                   |
| Jobs / scoring / tailoring | jobs scoring and tailoring stores/services                                                                   | `job-scoring`, `job-identify`, `resume-tailoring`, `profile-compress`                            |
| Applications / follow-up   | follow-up drafting paths                                                                                     | `followup`                                                                                       |
| Interview                  | interview prep paths                                                                                         | `interview-hr`, `interview-technical`, `star-r`                                                  |
| Onboarding / profile       | onboarding and profile AI paths                                                                              | `onboarding-archetypes`, `profile-import`, `pitch`, `portal-answers`, `import-tracklist`, `ping` |

Desktop pages must not gain new direct `AiService` injections (ADR-0005). Migration stays in
`libs/application` + `libs/data` + Rust.

## Target call pattern

Preferred: **single authorize-and-run** IPC (name TBD) that:

1. Accepts `skillId`, typed context / `resourceRefs`, workspace, Active Professional Context,
   requested `provider_class`, and egress consent handle.
2. Performs the Rust authorization gate.
3. Renders the skill **inside** the gate.
4. Binds an **authorization ticket** to the exact approved skill, payload digest, context,
   provider class, and destination (see [skill-optimization.md](skill-optimization.md)).
5. Dispatches only with that binding; ticket is single-use and short-lived.

Deprecated after cutover: frontend-supplied `systemPrompt` / `userPrompt` to `ai_run`.
`skill_render` may remain for preview-only UX if it cannot feed `ai_run` without a fresh gate.

## Explicit compatibility policies (all 19 Product Skills)

Each skill must ship a reviewed policy row before cutover. Template:

| Field                     | Requirement                                                         |
| ------------------------- | ------------------------------------------------------------------- |
| `id`                      | Exact skill directory name                                          |
| `workspaces`              | Explicit list (current skills: typically `[job-search]`)            |
| `permissions`             | Explicit minimum data permissions for real inputs                   |
| `provider_classes`        | Explicit allowlist; CLI only if sensitivity rules permit            |
| `max_input_tokens`        | Positive budget                                                     |
| `untrusted_inputs`        | Named context fields treated as untrusted                           |
| `sensitivity_ceiling`     | Max sensitivity of packs this skill may assemble (see threat model) |
| `requires_egress_consent` | Boolean                                                             |

Missing or invalid security-critical fields → fail closed (skill cannot dispatch).

Policy catalog lives with the design until implementation; the implementation PR commits the
executable policies next to or inside each skill’s frontmatter and adds a Rust test that every
wired skill has a complete policy.

## Atomic compatibility cutover

**Atomic** means one merge (or one flag flip with no mixed mode) where:

1. All 19 skills have valid policies.
2. The authorization gate is mandatory for every dispatch path.
3. `AiService.run` / `ai_run` reject unbound or frontend-authored prompt requests.
4. All listed callers use the gated API.
5. Regression suite for existing Job Search AI workflows is green (see below).

**Rejected interim:** half of callers still doing `renderSkill` + raw `ai_run` while others are
gated — that leaves the bypass open.

Feature-flagged rollout is allowed only if the flag disables **all** AI dispatch on the old path
globally (not per-skill), so there is never a production process that accepts both raw and gated
prompts.

## Regression coverage for existing AI workflows

Before declaring cutover done, run (with `--skip-nx-cache` where applicable):

- Unit/contract: gate binding, ticket replay, payload tamper, stale consent (N14–N17).
- Existing application specs that mock `AiService` updated to the gated API shape.
- Focused smoke (mocked provider): job scoring, resume tailoring multi-pass cache prefix, cover
  letter generate/tailor, CV import/generate/gap, interview-hr / technical / star-r, follow-up,
  profile-compress → job-scoring chain, onboarding archetypes.
- Negative: raw `ai_run` from a test harness denied.
- CLI: sensitivity ceiling enforced for Shared Career Evidence and derived packs (N18–N19).

Live provider runs remain opt-in; do not claim quality improvement without eval evidence.

## Implementation slice mapping

This migration is **Slice A** in [first-minimal-slice.md](first-minimal-slice.md), expanded to
include caller rewiring and regression coverage — not a silent follow-on after “metadata only.”
