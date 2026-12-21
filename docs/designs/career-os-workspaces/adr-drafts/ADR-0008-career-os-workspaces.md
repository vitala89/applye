# ADR draft: Career OS dual workspaces

- **Status:** `proposed`
- **Date:** 2026-12-21

## Context

Applye Desktop is a Job Search shell. The Owner approved evolving Applye into a Career Intelligence
OS with Job Search and Professional Work workspaces available simultaneously, independent of
employment status, plus shared career capabilities.

## Decision (proposed)

1. Introduce **Workspace** as a product navigation and AI context-scoping concept, not as new Nx
   libraries per workspace.
2. Both workspaces remain reachable at all times; employment status does not gate access.
3. Professional Work introduces **Employer Profile** and **Active Professional Context** for
   isolation of journals, meetings, and employer onboarding data.
4. Shared capabilities (Career Profile, Evidence, Skills/competencies, Goals, L&D, Communication
   Profile, AI Assistance) are single domain concepts consumed by both workspaces.
5. Workloom remains a separate Markdown-first lab; no Workloom desktop app; no automatic sync.
   Documented Workloom skills are proposed until a Particula pilot records validation.

## Consequences

- Requires workspace shell UI and context-pack enforcement before rich Professional Work AI.
- Company/Network roadmap continues but Professional Work MVP may precede Company foundation after
  Career Evidence persistence.
- Domain vocabulary updates needed after acceptance.

## Alternatives considered

- Separate apps or repos per workspace — rejected (fragmentation).
- Separate SQLite per employer from day one — deferred.
- Employment-status mode switch that disables Job Search — rejected (Owner mandate).
