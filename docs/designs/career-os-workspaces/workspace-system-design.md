# Workspace System Design

## Problem and scope

Today Applye Desktop is a single Job Search shell. The Owner wants two independent workspaces
available at once, shared career capabilities, multi-employer history, Career Evidence confirmation,
workspace-scoped AI context, local-first persistence, and privacy-preserving export/import — without
shipping a Workloom app or breaking ADR-0005/0006 boundaries.

### Assumptions

- Desktop remains the first Career OS surface.
- Career Evidence persistence lands from its approved design before Evidence-backed Professional Work features.
- Users may hold multiple Employer Profiles over time; only one Professional Work **active context** at a time for AI and journal scopes (switchable).

### Non-goals

- Physical Nx library per bounded context.
- Automatic cross-workspace or cross-employer AI context merge.
- Web account sync.
- Implementing Employer Onboarding persistence in this design PR.

## Recommended decision: Workspace as product shell

**Recommended (Alternative A):** Introduce **Workspace** as a product/navigation concept that groups
existing and future logical bounded contexts. Do **not** create `libs/job-search` / `libs/professional-work`.
Screen state stays in `libs/application` stores; domain in `libs/core`; gateways in `libs/data`.

**Rejected for now (Alternative B):** One new bounded-context library per workspace — premature physical
split, fights current Nx graph and ADR-0006 “logical contexts” policy.

**Deferred (Alternative C):** Fully separate SQLite files per employer — stronger isolation, higher
backup/UX cost; revisit only if threat model proves same-DB RLS-style scoping insufficient.

## Ubiquitous language additions (proposed)

| Term                            | Meaning                                                          | Avoid                                                              |
| ------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Workspace**                   | Product shell grouping features; Job Search or Professional Work | “Mode” that disables the other                                     |
| **Employer Profile**            | User-owned container for one employment/engagement context       | Automatic Contact; Company Intelligence object without user intent |
| **Active Professional Context** | The Employer Profile currently scoping journals/meetings/AI      | Global default that leaks across profiles                          |
| **Job Search Onboarding**       | Existing first-run Applye setup                                  | Employer Onboarding                                                |
| **Employer Onboarding**         | 30/60/90 plan for a workplace                                    | App first-run wizard                                               |
| **Product Skill**               | Versioned end-user AI prompt/workflow in `libs/skills`           | Development-agent skill                                            |
| **Personal Voice**              | Configurable Communication Profile expression layer              | Hard-coded “Vitalii Voice” in product                              |

Update `docs/domain-architecture.md` only after Owner approval of this design.

## Logical context map

See [diagrams/context-map.mmd](diagrams/context-map.mmd).

Job Search consumes: Job Discovery, Application Tracking, Documents, Company/Network/Interview
(as built), Career Intelligence (shared), AI Assistance.

Professional Work consumes: proposed **Professional Practice** logical area (journal, tasks,
meetings, employer onboarding, performance prep), Career Intelligence (shared), L&D/Communication,
AI Assistance.

**Learning & Development** ownership: shared capability with primary UX in Professional Work and
Interview Intelligence; single domain vocabulary; no duplicate progress stores.

## Navigation and simultaneous access

See [diagrams/workspace-nav.mmd](diagrams/workspace-nav.mmd).

- Persistent workspace switcher in the desktop chrome (not a modal that closes the other workspace’s data).
- Routes/feature entry points remain reachable; inactive workspace UI may unload heavy views but
  must not delete data or revoke access.
- Deep links preserve workspace + feature; keyboard accessible; announce workspace change to AT.

Accessibility (design baseline WCAG 2.2 AA for web-like desktop webview UI):

- Workspace control has accessible name, role, and state.
- Focus moves predictably on switch; no keyboard trap.
- Status of Active Professional Context visible without color alone.
- Reduced-motion respects existing tokens.

## Shared vs isolated entities

| Shared (cross-workspace)         | Isolated to Active Professional Context | Job Search–scoped                    |
| -------------------------------- | --------------------------------------- | ------------------------------------ |
| Career Profile                   | Daily journal entries                   | Jobs, Applications                   |
| Career Evidence (confirmed)      | Meeting notes / stand-up drafts         | Document drafts tied to applications |
| Skills/competencies (user-owned) | Employer Onboarding plans               | Discover sources                     |
| Career Goals                     | Sprint/1:1 working notes                | Pipeline stages                      |
| Communication Profile            | Performance-review scratchpads          |                                      |
| Learning progress (user-owned)   | Employer-specific tasks                 |                                      |

Confirmed Career Evidence may **reference** an Employer Profile as provenance without granting that
profile’s private notes to Job Search AI by default.

## Data ownership and lifecycle

- Desktop SQLite remains source of truth for private data.
- Employer Profile soft-archive supported; hard delete requires explicit confirm + backup reminder.
- Historical workspaces remain readable; AI default context is Active Professional Context only.
- Backup/restore continues to cover the whole local DB (existing VACUUM INTO path); per-profile
  export is a later privacy-preserving export slice.

## Career Evidence confirmation (aligned with `libs/core` lifecycle)

See [diagrams/evidence-confirm.mmd](diagrams/evidence-confirm.mmd). Matches #590 /
`career-evidence.ts`:

- **Distinct initial states:** user-written text starts as `draft` via `draftCareerEvidence`
  (origin `user`). AI or import inference starts as `proposal` via `proposeCareerEvidence`
  (origin `ai` | `import`). There is **no** transition that turns a draft into a proposal or vice
  versa as a required step.
- From either initial state the user may `confirmCareerEvidence` → `confirmed` (usable as a local
  fact) or `rejectCareerEvidence` → `rejected` (retained, not a fact).
- Origin is independent of review state. AI/imports cannot self-confirm.

Professional Work achievements: user-authored → `draft`; AI-suggested or imported → `proposal`.
Never silent facts.

### Confirmation is not authorization to share

Confirming Career Evidence only updates local review state. It does **not** authorize egress to a
provider, CLI adapter, export file, Workloom transfer, or another Employer Profile. Share requires
separate explicit consent (destination, scope, purpose). See [threat-model.md](threat-model.md) §13
and ADR-0010.

## Workspace-specific AI context

Deny-by-default context packs:

| Pack                | Includes                                                                 | Excludes by default                |
| ------------------- | ------------------------------------------------------------------------ | ---------------------------------- |
| `job-search`        | Profile summary, selected job/application, permitted documents           | Employer journals, colleague notes |
| `professional-work` | Active Employer Profile sanitized fields, selected journal/meeting draft | Other employers; full Job pipeline |
| `shared-career`     | Confirmed Evidence, goals, Communication Profile                         | Unconfirmed proposals; raw imports |
| `learning`          | Lesson state, phrase banks user opted in                                 | Employer secrets                   |

Permissions and pack assembly are enforced in the Rust authorization gate before dispatch, not by
prompt text alone. Sensitive Professional Work packs are denied to CLI adapters until isolation is
verified ([threat-model.md](threat-model.md) §12).

### Caches and in-flight requests on context switch

- AI result caches, prompt-cache prefixes, and compressed packs are **workspace- and
  employer-scoped**.
- When the user switches Active Professional Context or workspace: do not serve another context’s
  cache; cancel or fail in-flight requests authorized under the previous context (`ContextSwitched`).

## Local-first persistence and export/import

- New Professional Work tables require a future approved persistence design (not this PR’s code).
- Export packs are user-initiated, reviewed file manifests, redaction warnings, **egress consent**,
  and explicit scopes. Employer-authorized transfer (when claimed) is recorded separately from
  Career Evidence confirmation.
- Import treats files as untrusted; schema validation; no instruction override (see threat model).

## Desktop / Web / Mobile

| Concern             | Desktop                     | Web                                          | Mobile                                  |
| ------------------- | --------------------------- | -------------------------------------------- | --------------------------------------- |
| Workspace shell     | First implementation target | Later if account product needs it            | Out of scope until mobile target exists |
| Private journals    | Local SQLite                | Not assumed                                  | Capture-only candidate later            |
| Shared domain types | `libs/core`                 | Same language when backend exists            | Same                                    |
| AI                  | BYOK/CLI via Rust           | Managed/hosted only under ADR-0007 economics | TBD                                     |

## Alternatives summary

| Topic              | Recommendation                            | Why                                  |
| ------------------ | ----------------------------------------- | ------------------------------------ |
| Workspace modeling | Shell + logical contexts                  | Fits ADR-0006; avoids empty libs     |
| Isolation          | Same DB + scoped queries + active context | Pragmatic; backup already whole-file |
| L&D ownership      | Shared capability                         | Prevents three progress systems      |
| Skill runtime      | Extend `libs/skills` + Rust loader        | No second runtime                    |
| Workloom           | Reference + optional transfer             | Owner mandate                        |

## Contracts (proposed shapes — not implemented)

```ts
// Proposed — do not add to libs/core until approved implementation slice
type WorkspaceId = 'job-search' | 'professional-work';

interface EmployerProfileId {
  readonly value: string; // opaque local id
}

interface WorkspaceAiContextRequest {
  workspace: WorkspaceId;
  employerProfileId?: EmployerProfileId;
  skillId: string;
  resourceRefs: string[]; // explicit user-selected resources only
}
```

IPC and table schemas are **out of scope** until a persistence design for Professional Work is
approved separately. This document only constrains them.
