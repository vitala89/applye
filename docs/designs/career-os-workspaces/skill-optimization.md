# Skill architecture and token optimization strategy

## Goals

- Modular, versioned Product Skills with typed metadata and I/O contracts.
- Discovery and routing with progressive context loading.
- Shared reference materials loaded only when needed (all refs required by a mode — not an
  artificial single-file cap).
- Explicit permissions and workspace scope.
- Provider-neutral execution on the existing Applye AI path, with a **mandatory Rust authorization
  gate before dispatch**.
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

Today `ai_run` (`ai/mod.rs`) accepts an `AiRequest` with caller-supplied `system_prompt` and
`user_prompt`. That is the single dispatch entry for API and CLI modes. **Career OS design treats
arbitrary prompt IPC as a security defect to close:** dispatch must only proceed for requests that
passed the Rust authorization gate (skill id or equivalent authorized operation, workspace,
context pack, provider class, egress consent, budgets).

This is the runtime to **extend**, not replace. No Intentloom / second agent host.

## Mandatory authorization boundary (before `ai_run` dispatch)

Proposed order (all fail closed):

1. Resolve **skill id** (or deny anonymous/raw prompt requests).
2. Load and validate **security-critical metadata** (workspaces, permissions, provider_classes,
   max_input_tokens, untrusted_inputs). Missing or invalid → `SkillMetadataInvalid` / deny.
3. Check **workspace** and **Active Professional Context** against the skill’s allowlist.
4. Assemble **context pack** from explicit `resourceRefs` + permitted shared data only.
5. Check **provider class** (`api` | `cli:claude` | `cli:codex`): Professional Work sensitive packs
   denied to CLI until isolation review passes ([threat-model.md](threat-model.md) §12).
6. Check **egress consent** for this destination (confirmation of Career Evidence ≠ consent).
7. Enforce **token budget**; render skill with labeled untrusted inputs.
8. Only then call provider HTTP or CLI adapter.

See [diagrams/skill-runtime.mmd](diagrams/skill-runtime.mmd).

Frontend must not be able to bypass steps 1–7 by invoking `ai_run` with hand-built prompts. The
preferred shape is a skill-centric command (e.g. authorize-and-run) or an `ai_run` that rejects
requests lacking a gate token / skill binding produced in-process.

## Proposed skill package layout (post-approval)

```text
libs/skills/src/<skill-id>/
  <skill-id>.md          # frontmatter + SYSTEM/USER (required)
  references/            # optional large docs; loaded by mode policy
  evals/                 # optional fixtures (synthetic only)
```

Development-agent skills remain outside this tree.

## Metadata contract (proposed)

Extend frontmatter with explicit fields. **Security-critical keys fail closed** when missing or
invalid after the compatibility cutover — they are not silently ignored:

```yaml
version: 1
id: daily-standup
description: >
  Draft a truthful stand-up from user-provided facts.
workspaces: [professional-work]
permissions:
  - professional-work.journal.read_selected
  - shared.communication-profile.read
provider_classes: [api] # cli denied until isolation verified for this pack
inputs:
  - name: yesterday
  - name: today
  - name: blockers
output_schema: standup_v1
recommended_model: haiku-class
max_input_tokens: 4000
references: [] # mode policies may list multiple reference ids
requires_human_approval: false
requires_egress_consent: true
untrusted_inputs: [yesterday, today, blockers]
```

Permissions and provider class are **checked by Rust before render/dispatch**. The model cannot
grant itself access.

### Explicit compatibility policies (existing 19 Product Skills)

Do **not** treat empty permissions as “allow everything.” Each shipped skill gets an **explicit
compatibility policy** recorded in design and enforced in code:

| Policy field       | Rule                                                                        |
| ------------------ | --------------------------------------------------------------------------- |
| `workspaces`       | Explicit list (typically `[job-search]` for current skills)                 |
| `permissions`      | Explicit minimum set for that skill’s real inputs (e.g. profile + job text) |
| `provider_classes` | Explicit allowlist; may include `cli:*` only where threat model allows      |
| `max_input_tokens` | Explicit positive budget                                                    |
| `untrusted_inputs` | Explicit names of fields treated as untrusted data                          |

**Cutover:** Until a skill’s policy is present and valid, that skill **fails closed** (cannot
dispatch) rather than running under implicit legacy allow. Migration may land policies for all 19
skills in the first authorization-gate slice so Job Search does not regress. Unknown non-security
keys may still be ignored; security-critical keys may not.

## Discovery and routing

1. **Deterministic router (preferred):** UI intent, command palette, or feature button selects
   `skill-id` directly.
2. **Metadata router:** match user utterance to skill `description` / triggers via rules table
   (ported from Workloom Task Router policy, generalized).
3. **LLM fallback router:** only when (1)(2) fail; constrained to emit a skill id from an allowlist;
   never executes tools; still passes through the same authorization gate.

## Progressive context loading

| Layer                                          | Always | Sometimes                       | Never by default             |
| ---------------------------------------------- | ------ | ------------------------------- | ---------------------------- |
| Core SYSTEM of selected skill                  | Yes    |                                 |                              |
| Shared safety preamble (single short fragment) | Yes    |                                 | Deduplicated — one copy      |
| Reference materials for selected mode          |        | All refs required by that mode  | Entire unused reference tree |
| Communication Profile                          |        | If skill lists permission       | Full journal history         |
| Employer notes                                 |        | Explicit resourceRefs + consent | Other employers              |
| Repository / agent instructions                |        |                                 | Always                       |

### English Coach methodologies (preserve)

- English Learning System
- Speaking Markup System
- Speaking Automation System
- Interactive scenarios / role-play
- Active recall / spaced repetition
- Evidence-based feedback

Select the **mode** before loading references (Workloom rule). Load **every reference required by
that mode** (for example Speaking Automation may require both Speaking Automation and Speaking
Markup systems). Do **not** introduce an artificial single-reference limitation. Still avoid loading
references for modes that were not selected. Prefer section anchors / partial loads inside a large
file when that preserves methodology without shipping unused modes.

## Personal Voice / Communication Profile

- Ship reusable `personal-voice` instructions **without** personal identity hard-coding.
- User preferences (tone, formality, contractions, language for explanations) live in user data.
- Render merges preference JSON into placeholders after permission check.
- Owner-specific Workloom “Vitalii Voice” remains a private preference pack, not a public skill name.

## Token optimization levers

| Lever                    | Mechanism                                                                     | Safety constraint                                                       |
| ------------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Model routing            | `recommended_model` roles; haiku-class for drafts; stronger for deep coaching | Do not strip safety preamble                                            |
| Caching                  | Expand `[CACHE_END]` where stable prefixes exist                              | Cache keys include workspace + employer context; no cross-context reuse |
| Compression              | Reuse `profile-compress` patterns for career packs                            | User can inspect compressed form                                        |
| Deduped system fragments | Shared safety + honesty rules as one include                                  | Still present every call                                                |
| Output schemas           | JSON schema validation in Rust                                                | Fail closed on malformed output                                         |
| Budgets                  | `max_input_tokens` enforced pre-flight                                        | Surfaced error to UI                                                    |
| Mode-scoped refs         | Load all required refs for the mode only                                      | Do not drop a required methodology file to save tokens                  |

Optimization must not remove safety instructions or reduce verified output quality. Compare
before/after with eval fixtures ([test-strategy.md](test-strategy.md)).

## Error handling

Structured errors (proposed): `SkillNotFound`, `SkillMetadataInvalid`, `PermissionDenied`,
`ProviderClassDenied`, `EgressConsentRequired`, `ContextBudgetExceeded`, `UntrustedContentRejected`,
`OutputSchemaInvalid`, `ContextSwitched`, `ProviderFailed`, `Cancelled`.

UI maps these to i18n strings; no raw provider payloads in logs.

## Human approval and consent

Required when:

- Confirming Career Evidence (**fact** lifecycle only — not share).
- Explicit **egress / share** consent for provider, CLI, export, or transfer destinations.
- Exporting/importing cross-system packs (Workloom transfer).
- Any skill marked `requires_human_approval`.
- External side effects (mail, calendar, employer systems) — default deny; not in MVP.

## Alternatives

| Option                                 | Verdict                                         |
| -------------------------------------- | ----------------------------------------------- |
| Keep flat MD + match arms only         | Insufficient for workspace scope / refs         |
| Keep arbitrary `ai_run` prompts        | Rejected — bypasses authorization               |
| Implicit empty-permission legacy allow | Rejected — fail closed with explicit policies   |
| Full agent framework (Intentloom)      | Rejected for MVP — second runtime               |
| Store skills only in SQLite            | Rejected — loses reviewable versioned MD in git |
| TypeScript-owned skill loader          | Rejected — keys and AI calls stay in Rust       |

## Migration steps (after approval)

1. Land explicit compatibility policies for all 19 skills + authorization gate (fail closed).
2. Bind dispatch to gate output; reject raw arbitrary prompts.
3. CLI isolation review before Professional Work sensitive packs on CLI.
4. Shared safety fragment + dedupe; workspace-scoped caches.
5. Add Professional Work skills one-by-one with evals.
6. English Coach references as optional asset pack with **mode-required multi-reference** load.
