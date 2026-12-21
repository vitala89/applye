# Skill architecture and token optimization strategy

## Goals

- Modular, versioned Product Skills with typed metadata and I/O contracts.
- Discovery and routing with progressive context loading.
- Shared reference materials loaded only when needed.
- Explicit permissions and workspace scope.
- Provider-neutral execution on the existing Applye AI path.
- Configurable user preferences (Communication Profile / Personal Voice).
- Structured errors and human approval where required.
- Measure tokens, latency, quality, and regressions — no claimed wins without evidence.

## Current runtime (baseline)

Today Rust `apps/desktop/src-tauri/src/ai/skills.rs`:

- Compiles each `libs/skills/src/<id>/<id>.md` via `include_str!`.
- Parses simple frontmatter (`version`, `description`, `inputs`, `output_format`,
  `recommended_model`).
- Splits `[SYSTEM]` / `[USER]`, interpolates `{{placeholders}}`.
- Optional `[CACHE_END]` for prompt-cacheable prefixes (`resume-tailoring`).
- Match-arm registration + test that every prompt is wired (`UNWIRED_PROMPTS` empty).

This is the runtime to **extend**, not replace. No Intentloom / second agent host.

## Proposed skill package layout (post-approval)

```text
libs/skills/src/<skill-id>/
  <skill-id>.md          # frontmatter + SYSTEM/USER (required)
  references/            # optional large docs; loaded by section id
  evals/                 # optional fixtures (synthetic only)
```

Development-agent skills remain outside this tree.

## Metadata contract (proposed)

Extend frontmatter with explicit fields (parsed in Rust; unknown keys ignored until wired):

```yaml
version: 1
id: daily-standup
description: >
  Draft a truthful stand-up from user-provided facts.
workspaces: [professional-work]
permissions:
  - professional-work.journal.read_selected
  - shared.communication-profile.read
inputs:
  - name: yesterday
  - name: today
  - name: blockers
output_schema: standup_v1 # named schema registry entry
recommended_model: haiku-class # role, not hard vendor lock
max_input_tokens: 4000
references: [] # none by default
requires_human_approval: false
untrusted_inputs: [yesterday, today, blockers]
```

Permissions are **checked by application/Rust before render**. The model cannot grant itself access.

## Discovery and routing

1. **Deterministic router (preferred):** UI intent, command palette, or feature button selects
   `skill-id` directly.
2. **Metadata router:** match user utterance to skill `description` / triggers via rules table
   (ported from Workloom Task Router policy, generalized).
3. **LLM fallback router:** only when (1)(2) fail; constrained to emit a skill id from an allowlist;
   never executes tools.

See [diagrams/skill-runtime.mmd](diagrams/skill-runtime.mmd).

## Progressive context loading

| Layer                                          | Always | Sometimes                     | Never by default        |
| ---------------------------------------------- | ------ | ----------------------------- | ----------------------- |
| Core SYSTEM of selected skill                  | Yes    |                               |                         |
| Shared safety preamble (single short fragment) | Yes    |                               | Deduplicated — one copy |
| Reference section                              |        | On mode match (English Coach) | Entire reference tree   |
| Communication Profile                          |        | If skill lists permission     | Full journal history    |
| Employer notes                                 |        | Explicit resourceRefs         | Other employers         |
| Repository / agent instructions                |        |                               | Always                  |

English Coach methodologies preserved:

- English Learning System
- Speaking Markup System
- Speaking Automation System
- Interactive scenarios / role-play
- Active recall / spaced repetition
- Evidence-based feedback

Implementation loads **one** reference file (or section anchors) per mode, matching Workloom’s
“Select the mode before loading references” rule.

## Personal Voice / Communication Profile

- Ship reusable `personal-voice` instructions **without** personal identity hard-coding.
- User preferences (tone, formality, contractions, language for explanations) live in user data.
- Render merges preference JSON into placeholders after permission check.
- Owner-specific Workloom “Vitalii Voice” remains a private preference pack, not a public skill name.

## Token optimization levers

| Lever                    | Mechanism                                                                     | Safety constraint                                     |
| ------------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------- |
| Model routing            | `recommended_model` roles; haiku-class for drafts; stronger for deep coaching | Do not strip safety preamble                          |
| Caching                  | Expand `[CACHE_END]` where stable prefixes exist                              | Cache keys must not leak secrets across users/devices |
| Compression              | Reuse `profile-compress` patterns for career packs                            | User can inspect compressed form                      |
| Deduped system fragments | Shared safety + honesty rules as one include                                  | Still present every call                              |
| Output schemas           | JSON schema validation in Rust                                                | Fail closed on malformed output                       |
| Budgets                  | `max_input_tokens` enforced pre-flight                                        | Surfaced error to UI                                  |

Optimization must not remove safety instructions or reduce verified output quality. Compare
before/after with eval fixtures ([test-strategy.md](test-strategy.md)).

## Error handling

Structured errors (proposed): `SkillNotFound`, `PermissionDenied`, `ContextBudgetExceeded`,
`UntrustedContentRejected`, `OutputSchemaInvalid`, `ProviderFailed`, `Cancelled`.

UI maps these to i18n strings; no raw provider payloads in logs.

## Human approval

Required when:

- Confirming Career Evidence.
- Exporting/importing cross-system packs (Workloom transfer).
- Any skill marked `requires_human_approval`.
- External side effects (mail, calendar, employer systems) — default deny; not in MVP.

## Alternatives

| Option                            | Verdict                                         |
| --------------------------------- | ----------------------------------------------- |
| Keep flat MD + match arms only    | Insufficient for workspace scope / refs         |
| Full agent framework (Intentloom) | Rejected for MVP — second runtime               |
| Store skills only in SQLite       | Rejected — loses reviewable versioned MD in git |
| TypeScript-owned skill loader     | Rejected — keys and AI calls stay in Rust       |

## Migration steps (after approval)

1. Document metadata schema; add parser tests without new skills.
2. Add permission checks around existing `render` callers.
3. Introduce shared safety fragment + dedupe.
4. Add Professional Work skills one-by-one with evals.
5. English Coach references as optional asset pack with progressive load.
