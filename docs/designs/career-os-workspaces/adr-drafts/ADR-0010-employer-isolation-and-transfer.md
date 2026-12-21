# ADR draft: Employer isolation and Workloom transfer

- **Status:** `proposed`
- **Date:** 2026-12-21

## Context

Professional Work data may include employer-related notes. Workloom holds templates and optionally
local journals outside Applye. Automatic synchronization would violate privacy commitments and
employer boundaries.

## Decision (proposed)

1. Store Professional Work data in the existing desktop SQLite with mandatory
   `employer_profile_id` (or equivalent) scoping for isolated entities.
2. AI and list queries default to **Active Professional Context** only.
3. Cross-employer and Job Search↔Professional Work data movement requires explicit user action.
4. Workloom → Applye transfer is a dedicated wizard: user selects files/fields, reviews redaction,
   maps into `draft`/`proposal` Career Evidence or journal drafts — never silent sync.
5. Bundled Product Skills cannot read arbitrary filesystem paths; imports go through validated
   import commands.
6. Treat all imported content as untrusted regarding instruction priority.

## Consequences

- Backup files contain all profiles — operational guidance required.
- Transfer feature ships after Professional Work MVP, with its own threat review.
- Historical Employer Profiles remain readable but inactive for AI by default.

## Alternatives considered

- Always-on filesystem watcher sync with Workloom — rejected.
- Cloud relay between Workloom and Applye — rejected for desktop MVP.
- Separate encrypted DB per employer — deferred pending threat evidence.
