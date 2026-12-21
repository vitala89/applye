# Career OS workspaces and AI Skills

- **Status:** Design approved; implementation not started.
- **Date:** 2026-12-21 (approved 2026-12-22)
- **Design:** [docs/designs/career-os-workspaces/README.md](../../designs/career-os-workspaces/README.md)
- **Approved revision:** `52144d7ce092834367574b8df98cb016f39273c3` ([#617](https://github.com/vitala89/applye/pull/617))
- **Related:** ADR-0006, ADR-0007, Career Evidence persistence design, AI-first learning brief,
  Workloom Markdown pilot (external).

## Summary

Evolve Applye into a Career Intelligence OS with simultaneous **Job Search** and
**Professional Work** workspaces, shared career capabilities, modular Product Skills (separate from
development-agent skills), and an explicit privacy-preserving path to promote Workloom workflows
after Particula pilot validation — without a Workloom desktop app and without automatic sync.

## Next actions

1. Land Career Evidence desktop persistence (#597).
2. Implement authorized Career OS slices per
   [first-minimal-slice.md](../../designs/career-os-workspaces/first-minimal-slice.md) (auth gate /
   skill-policy cutover first).
3. Do not start Professional Work persistence or new Product Skills without linking the approved
   design revision.
