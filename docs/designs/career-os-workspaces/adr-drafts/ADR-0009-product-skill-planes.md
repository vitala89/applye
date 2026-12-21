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
4. Gate issues a **single-use ticket** bound to the exact approved skill, payload digest, context,
   provider class, and destination. Reject modified payloads, replayed/invalid tickets, and stale
   consent.
5. Extend Product Skill frontmatter with workspace scope, permissions, provider_classes,
   sensitivity_ceiling, budgets, reference ids, and approval/consent flags; check them **outside**
   the LLM.
6. Every existing Product Skill receives an **explicit compatibility policy**. Missing or invalid
   security-critical metadata **fails closed**. Migrate all `AiService` / `renderSkill` / `ai_run`
   callers in an **atomic cutover** (ai-caller-migration.md).
7. Prefer deterministic routing; LLM router only as allowlisted fallback; still gate-bound.
8. Progressive reference loading: select mode first; load **all references required by that mode**
   (no artificial single-reference limit).
9. Generalize owner-specific voice into **Personal Voice** driven by Communication Profile data.
10. Do not introduce Intentloom or a second agent runtime for Applye MVP skills.
11. CLI eligibility follows **data sensitivity and provenance** across all workspaces — including
    Shared Career Evidence and derived packs — until isolation is verified. Workspace switching
    must not bypass these rules (threat model §12).

## Consequences

- First implementation slice must authorize all 19 skills, rewire callers, and disable the raw
  prompt path together, or Job Search AI stops until the atomic cutover completes.
- `ai_run` contract changes (or a successor command) are a public IPC/security change — Design First
  implementation PR required after this design’s approval.
- Eval, regression of existing AI workflows, and token measurement become part of the cutover PR.

## Alternatives considered

- Port product skills to TypeScript — rejected (keys/AI remain Rust-side).
- Keep arbitrary `ai_run` prompts with UI-only checks — rejected (bypassable).
- Implicit legacy allow for empty permissions — rejected (fail closed).
- Full agent tool-calling framework now — rejected (YAGNI; security surface).
- Merge AIF and product skills directories — rejected.
