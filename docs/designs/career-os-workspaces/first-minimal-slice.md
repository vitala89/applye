# First minimal implementation slice (after approval)

This is a **proposal for the first coding PR after Owner approval**. It is not authorized by the
design PR itself.

## Recommended first slices (split PRs)

Prefer small PRs rather than one XL change. Order matters for security.

### Slice A — Authorization gate + atomic caller/skill cutover

**In scope** (see [ai-caller-migration.md](ai-caller-migration.md))

- Mandatory Rust authorization boundary before provider/CLI dispatch.
- Single-use tickets bound to skill, payload digest, context, provider, destination; reject
  tamper, replay, invalid tickets, stale consent (N14–N17).
- Reject arbitrary frontend prompt requests (close today’s `AiRequest` prompt-bypass).
- Explicit compatibility policies for **all 19** Product Skills including `sensitivity_ceiling`.
- Migrate **all** `AiService` / `renderSkill` / `ai_run` callers; **atomic cutover** — no mixed
  raw + gated production path (N20–N21).
- Structured errors including `SkillMetadataInvalid`, `ProviderClassDenied`,
  `EgressConsentStale`, `AuthorizationReplay`, `PayloadDigestMismatch`, `ContextSwitched`.
- Regression coverage for existing Job Search AI workflows listed in the migration doc.
- Unit/contract tests for N1–N2, N14–N21.
- No new Markdown Product Skills wired into `skill_source`.

**Out of scope**

- Professional Work features, journal tables, English Coach pack, Workloom import.
- Enabling CLI for packs at denied sensitivity ceilings (blocked until isolation review).

**Depends on:** Owner approval of this design.

### Slice B — CLI isolation review (docs + verification; may be same or adjacent PR)

**In scope**

- Recorded verification of Claude Code and Codex adapters: filesystem, sandbox, MCP/tools, network,
  configuration boundaries against threat model §12.
- Enforce sensitivity/provenance CLI denies for Shared Career Evidence, derived packs, and
  Professional Work employer notes across **all** workspaces (N18–N19); workspace switch cannot
  bypass.

**Out of scope**

- Expanding CLI tool use for product skills.

### Slice C — Minimal workspace switching UI

**In scope**

- Desktop chrome control: Job Search | Professional Work.
- Professional Work home placeholder (i18n) — **or** link only to shared Profile if Owner prefers
  zero dead-ends.
- Routing that preserves Job Search features unchanged.
- Accessibility criteria A1–A3.
- No new SQLite tables.
- If any AI is reachable from the shell, it still goes through Slice A’s gate; workspace switch
  cancels/fails prior-context in-flight work (N7).

**Out of scope**

- Journal, Employer Profile persistence, Professional Work AI packs.

**Depends on:** Design approval; Slice A preferred first; ADR-0005 respected.

## Explicitly not the first slice

- Employer Onboarding 30/60/90 persistence (needs its own Design First data design).
- Activating Workloom skill Markdown in the binary.
- Workloom auto or bulk import.
- Treating any Workloom workflow as pilot-validated without Particula pilot evidence.

## Exit criteria for “Career OS foundation started”

- Design Approved with SHA.
- Slice A merged with N1–N2 (and Job Search policy) tests green.
- Slice B isolation status recorded (pass or explicit remaining denies).
- Slice C merged with a11y manual note or automated checks.
- CURRENT_STATE updated to next action: Professional Work MVP design for journal/employer profile.
