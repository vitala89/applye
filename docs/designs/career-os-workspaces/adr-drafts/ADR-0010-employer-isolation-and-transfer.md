# ADR draft: Employer isolation and Workloom transfer

- **Status:** `proposed`
- **Date:** 2026-12-21
- **Revised:** 2026-12-21 (confirm vs share, caches, in-flight handling)

## Context

Professional Work data may include employer-related notes. Workloom holds templates and optionally
local journals outside Applye. Automatic synchronization would violate privacy commitments and
employer boundaries. Career Evidence confirmation must not be mistaken for permission to share.

## Decision (proposed)

1. Store Professional Work data in the existing desktop SQLite with mandatory
   `employer_profile_id` (or equivalent) scoping for isolated entities.
2. AI and list queries default to **Active Professional Context** only.
3. Cross-employer and Job Search↔Professional Work data movement requires explicit user action and
   **egress consent** (destination, scope, purpose).
4. **Confirmation ≠ share:** `confirmCareerEvidence` creates a local fact only. Sharing to a
   provider, CLI, export, Workloom, or another profile needs a separate authorization step.
5. **Employer-authorized data transfer** is an explicit user assertion for a named pack when policy
   requires it — never inferred from confirmation or from “AI already saw this.”
6. Workloom → Applye transfer is a dedicated wizard: user selects files/fields, reviews redaction,
   maps into `draft` (user-authored) or `proposal` (imported inference) Career Evidence or journal
   drafts — never silent sync.
7. Bundled Product Skills cannot read arbitrary filesystem paths; imports go through validated
   import commands.
8. Treat all imported content as untrusted regarding instruction priority.
9. **Workspace-scoped caches** key on workspace + Active Professional Context (+ skill). On switch:
   do not reuse foreign cache entries; cancel or fail in-flight requests authorized under the prior
   context.
10. CLI eligibility for any pack (including Shared Career Evidence pulled into Job Search) follows
    sensitivity/provenance rules; switching workspace does not bypass them.

## Consequences

- Backup files contain all profiles — operational guidance required.
- Transfer feature ships after Professional Work MVP, with its own threat review.
- Historical Employer Profiles remain readable but inactive for AI by default.
- UX must present confirm and share as separate actions.

## Alternatives considered

- Always-on filesystem watcher sync with Workloom — rejected.
- Cloud relay between Workloom and Applye — rejected for desktop MVP.
- Treat confirmation as share consent — rejected.
- Separate encrypted DB per employer — deferred pending threat evidence.
