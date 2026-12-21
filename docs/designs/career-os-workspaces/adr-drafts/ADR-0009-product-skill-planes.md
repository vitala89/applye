# ADR draft: Product skill architecture and plane separation

- **Status:** `proposed`
- **Date:** 2026-12-21

## Context

Applye embeds Product Skills as Markdown in `libs/skills` compiled into Rust. Separately,
development-agent skills (AIF) guide coding agents. Workloom validates additional Markdown skills for
professional work and communication. Mixing planes risks permission confusion and unsafe context.

## Decision (proposed)

1. Keep **one product skill runtime**: extend the existing Rust `skills.rs` loader and `ai_run` path.
2. Enforce three planes: Product Skills, Development-agent Skills, Workloom Skills (external).
3. Extend Product Skill frontmatter with workspace scope, permissions, budgets, reference ids, and
   human-approval flags; check permissions **outside** the LLM.
4. Prefer deterministic routing; LLM router only as allowlisted fallback.
5. Progressive reference loading for large coaching materials.
6. Generalize owner-specific voice into **Personal Voice** driven by Communication Profile data.
7. Do not introduce Intentloom or a second agent runtime for Applye MVP skills.

## Consequences

- Existing 19 skills need compatible defaults during migration.
- New Professional Work skills stay unwired until approved implementation slices.
- Eval and token measurement become part of skill change PRs.

## Alternatives considered

- Port product skills to TypeScript — rejected (keys/AI remain Rust-side).
- Full agent tool-calling framework now — rejected (YAGNI; security surface).
- Merge AIF and product skills directories — rejected.
