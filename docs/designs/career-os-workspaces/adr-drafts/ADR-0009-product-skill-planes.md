# ADR draft: Product skill architecture and plane separation

- **Status:** `proposed`
- **Date:** 2026-12-21
- **Revised:** 2026-12-21 (authorization gate, fail-closed metadata, CLI provider class)

## Context

Applye embeds Product Skills as Markdown in `libs/skills` compiled into Rust. Separately,
development-agent skills (AIF) guide coding agents. Workloom proposes additional Markdown skills for
professional work and communication. Mixing planes risks permission confusion and unsafe context.

Today `ai_run` accepts caller-supplied prompts. That bypasses skill and context authorization if the
frontend can invent prompts.

## Decision (proposed)

1. Keep **one product skill runtime**: extend the existing Rust `skills.rs` loader and AI dispatch
   path.
2. Enforce three planes: Product Skills, Development-agent Skills, Workloom Skills (external).
3. Introduce a **mandatory Rust authorization gate before provider/CLI dispatch**. Arbitrary
   frontend prompt requests must not bypass workspace, skill, context-pack, provider-class, or
   egress checks.
4. Extend Product Skill frontmatter with workspace scope, permissions, provider_classes, budgets,
   reference ids, and approval/consent flags; check them **outside** the LLM.
5. Every existing Product Skill receives an **explicit compatibility policy**. Missing or invalid
   security-critical metadata **fails closed** (no implicit empty-permission allow).
6. Prefer deterministic routing; LLM router only as allowlisted fallback; still gate-bound.
7. Progressive reference loading: select mode first; load **all references required by that mode**
   (no artificial single-reference limit).
8. Generalize owner-specific voice into **Personal Voice** driven by Communication Profile data.
9. Do not introduce Intentloom or a second agent runtime for Applye MVP skills.
10. Deny sensitive Professional Work context to Claude Code / Codex CLI adapters until isolation is
    verified (threat model §12).

## Consequences

- First implementation slice must authorize all 19 skills with explicit policies or Job Search AI
  stops until policies land.
- `ai_run` contract changes (or a successor command) are a public IPC/security change — Design First
  implementation PR required after this design’s approval.
- Eval and token measurement become part of skill change PRs.

## Alternatives considered

- Port product skills to TypeScript — rejected (keys/AI remain Rust-side).
- Keep arbitrary `ai_run` prompts with UI-only checks — rejected (bypassable).
- Implicit legacy allow for empty permissions — rejected (fail closed).
- Full agent tool-calling framework now — rejected (YAGNI; security surface).
- Merge AIF and product skills directories — rejected.
