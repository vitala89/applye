# First minimal implementation slice (after approval)

This is a **proposal for the first coding PR after Owner approval**. It is not authorized by the
design PR itself.

## Recommended first slices (split PRs)

Prefer small PRs rather than one XL change. Order matters for security.

### Slice A — Authorization gate + explicit skill compatibility policies

**In scope**

- Mandatory Rust authorization boundary before provider/CLI dispatch.
- Reject arbitrary frontend prompt requests that bypass skill/workspace/context/provider/egress
  checks (close today’s `AiRequest` prompt-bypass shape, or bind `ai_run` to in-process gate
  tokens only).
- Explicit compatibility policies for **all 19** existing Product Skills (workspaces, permissions,
  `provider_classes`, budgets, `untrusted_inputs`). Missing/invalid security-critical metadata
  fails closed.
- Structured errors including `SkillMetadataInvalid`, `ProviderClassDenied`, `EgressConsentRequired`,
  `ContextSwitched`.
- Unit/contract tests for N1–N2 and baseline Job Search skill dispatch still succeeding with
  policies present.
- No new Markdown Product Skills wired into `skill_source`.

**Out of scope**

- Professional Work features, journal tables, English Coach pack, Workloom import.
- Enabling CLI for Professional Work sensitive packs (blocked until isolation review).

**Depends on:** Owner approval of this design.

### Slice B — CLI isolation review (docs + verification; may be same or adjacent PR)

**In scope**

- Recorded verification of Claude Code and Codex adapters: filesystem, sandbox, MCP/tools, network,
  configuration boundaries against threat model §12.
- Keep deny of sensitive Professional Work context to CLI until verification passes.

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
