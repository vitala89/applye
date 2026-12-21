# First minimal implementation slice (after approval)

This is a **proposal for the first coding PR after Owner approval**. It is not authorized by the
design PR itself.

## Recommended first slice: P1 skill metadata hardening + P2 workspace shell (split PRs)

Prefer **two** small PRs rather than one XL change.

### Slice A — Skill metadata & permission seam (no new user skills)

**In scope**

- Parse extended frontmatter fields (workspaces, permissions, budgets) with backward compatibility
  for existing 19 skills (defaults: `workspaces: [job-search]`, empty permissions = legacy behavior
  flagged for follow-up).
- Central short safety preamble dedupe helper.
- Structured skill errors surfaced to existing AI UI paths.
- Unit tests for parser + deny paths.
- No new Markdown skills wired into `skill_source`.

**Out of scope**

- Professional Work features, journal tables, English Coach pack, Workloom import.

**Depends on:** Owner approval of this design; preferably CE persistence in flight but not blocking
parser work.

### Slice B — Minimal workspace switching UI

**In scope**

- Desktop chrome control: Job Search | Professional Work.
- Professional Work home placeholder (i18n) explaining “coming soon” / empty state — **or** link only
  to existing shared Profile if Owner prefers zero dead-ends.
- Routing that preserves Job Search features unchanged.
- Accessibility criteria A1–A3.
- No new SQLite tables.

**Out of scope**

- Journal, Employer Profile persistence, AI skill calls from Professional Work.

**Depends on:** Slice A optional; design approval required; ADR-0005 respected (store owns shell
state if any).

## Explicitly not the first slice

- Employer Onboarding 30/60/90 persistence (needs its own Design First data design).
- Activating Workloom skill Markdown in the binary.
- Workloom auto or bulk import.

## Exit criteria for “Career OS foundation started”

- Design Approved with SHA.
- Slice A merged with tests.
- Slice B merged with a11y manual note or automated checks.
- CURRENT_STATE updated to next action: Professional Work MVP design for journal/employer profile.
