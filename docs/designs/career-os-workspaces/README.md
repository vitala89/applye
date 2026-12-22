# Career OS — Workspace Architecture & AI Skills

Design proposal. Vitalii Kasap merged the design pull request
[#617](https://github.com/vitala89/applye/pull/617) on 2026-12-22, approving revision
`52144d7ce092834367574b8df98cb016f39273c3`. Implementation remains a separate Design First step:
implement only approved slices after that revision, in separate PRs. No silent runtime/schema work
from this document alone.

|                          |                                                                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status                   | Approved                                                                                                                                                |
| Task slug                | `career-os-workspaces`                                                                                                                                  |
| Approved design revision | `52144d7ce092834367574b8df98cb016f39273c3`                                                                                                              |
| Design PR                | [#617](https://github.com/vitala89/applye/pull/617) (squash merge)                                                                                      |
| Implementation           | Not started. Next coding priority remains Career Evidence desktop persistence (#597), then post-approval Career OS slices per `first-minimal-slice.md`. |
| Related                  | ADR-0005, ADR-0006, ADR-0007; Career Evidence persistence design; AI-first learning brief (#611); Workloom (Markdown-first personal pilot)              |

Canon: [architecture.md](../../architecture.md), [domain-architecture.md](../../domain-architecture.md),
[DESIGN_FIRST.md](../../governance/DESIGN_FIRST.md), [VALIDATION_MATRIX.md](../../governance/VALIDATION_MATRIX.md),
[CODE_QUALITY.md](../../governance/CODE_QUALITY.md), [ROADMAP.md](../../../ROADMAP.md),
[WEB_PRODUCT_STRATEGY.md](../../product/WEB_PRODUCT_STRATEGY.md).

## Purpose

Evolve Applye into a **Career Intelligence OS** covering the professional lifecycle through two
independent workspaces available simultaneously, plus a modular product AI Skills plane that can
absorb validated Workloom workflows without building a Workloom desktop app and without mixing
repository development-agent skills with end-user product skills.

## Document index

| Artifact                                                 | Role                                                       |
| -------------------------------------------------------- | ---------------------------------------------------------- |
| [current-state-analysis.md](current-state-analysis.md)   | Implemented vs proposed; duplication; stale state findings |
| [product-strategy.md](product-strategy.md)               | Career OS product strategy and Workloom boundary           |
| [workspace-system-design.md](workspace-system-design.md) | DDD, navigation, data ownership, isolation, platforms      |
| [ai-skills-inventory.md](ai-skills-inventory.md)         | Applye + Workloom inventory and migration mapping          |
| [skill-optimization.md](skill-optimization.md)           | Modular skill architecture and token optimization          |
| [ai-caller-migration.md](ai-caller-migration.md)         | AiService/ai_run caller migration and atomic cutover       |
| [threat-model.md](threat-model.md)                       | Security, privacy, AI safety                               |
| [test-strategy.md](test-strategy.md)                     | Risk-based tests and AI evaluation plan                    |
| [roadmap.md](roadmap.md)                                 | Dependency-aware roadmap reconciled with current sequence  |
| [acceptance-criteria.md](acceptance-criteria.md)         | Design and first-slice acceptance                          |
| [first-minimal-slice.md](first-minimal-slice.md)         | Smallest post-approval implementation slice                |
| [project-plan.md](project-plan.md)                       | Planning, SWOT, RACI, effort bands                         |
| [adr-drafts/](adr-drafts/)                               | Draft ADRs for Owner decision                              |
| [diagrams/](diagrams/)                                   | Mermaid sources                                            |
| [skill-specs/](skill-specs/)                             | Design-only Markdown product skill sketches (inactive)     |

## Diagrams

Mermaid only (no UI layout, no new deployment topology requiring draw.io/Excalidraw).

- [diagrams/context-map.mmd](diagrams/context-map.mmd) — logical bounded contexts and workspace grouping
- [diagrams/workspace-nav.mmd](diagrams/workspace-nav.mmd) — simultaneous workspace access
- [diagrams/data-isolation.mmd](diagrams/data-isolation.mmd) — employer profiles and shared capabilities
- [diagrams/skill-planes.mmd](diagrams/skill-planes.mmd) — product skills vs development-agent skills
- [diagrams/skill-runtime.mmd](diagrams/skill-runtime.mmd) — discovery, routing, progressive context
- [diagrams/evidence-confirm.mmd](diagrams/evidence-confirm.mmd) — Career Evidence confirmation
- [diagrams/workloom-transfer.mmd](diagrams/workloom-transfer.mmd) — explicit user-reviewed transfer

## Existing vs proposed (summary)

### Already on `main` (implemented or approved design)

- Desktop job-search product: Discover, Jobs, Applications, Documents, Interview prep skills, Profile.
- Nineteen versioned product prompts in `libs/skills`, loaded by Rust `include_str!` (`skills.rs`).
- Career Evidence **domain** foundation (#590): draft / propose / confirm / reject; no persistence id.
- Career Evidence **desktop persistence** System Design approved (`805acf14…`); open implementation
  PR [#597](https://github.com/vitala89/applye/pull/597) (merge conflicts with `main` as of discovery).
- ADR-0006 / ADR-0007 Career + Web direction accepted.
- AI-first learning and career development strategy documented (#611) — proposed, not implemented.
- Development-agent AIF skills under `.claude/skills` (and Cursor mirrors) — not product runtime.

### Proposed by this design (not implemented)

- Two simultaneous product workspaces: **Job Search** and **Professional Work**.
- Shared capability plane (Career Profile, Evidence, Skills, Goals, L&D, Communication Profile, AI).
- Multiple employer profiles / historical Professional Work spaces with deny-by-default isolation.
- Mandatory Rust authorization gate before `ai_run` dispatch; fail-closed skill compatibility policies.
- CLI adapter threat coverage; deny sensitive Professional Work packs to CLI until isolation verified.
- Confirm ≠ share / egress consent; workspace-scoped caches; in-flight cancel on employer switch.
- Product skill metadata, progressive multi-reference loading, Personal Voice.
- Explicit privacy-preserving Workloom → Applye transfer (never automatic sync); Workloom workflows
  marked proposed until Particula pilot validation.
- Threat model, negative security acceptance cases, evals, and roadmap reconciliation.

## Non-goals (this design PR)

- No production code, migrations, IPC, schemas, or dependency changes.
- No Workloom desktop application.
- No automatic sync of employer or private Workloom data.
- No activation of new product skills in the desktop binary.
- No merge of #597 from this PR; Career Evidence persistence remains its own track.
- No Intentloom / second agent runtime introduction.

## Owner decisions requested

See [acceptance-criteria.md](acceptance-criteria.md) and draft ADRs. Highest leverage:

1. Accept **Workspace** as a product shell over logical contexts (recommended) vs new physical libraries now.
2. Accept **two skill planes** (product vs development-agent) with hard permission separation.
3. Accept the **mandatory Rust authorization gate** with ticket binding (skill/payload/context/
   provider/destination) and fail-closed explicit policies for all 19 Product Skills, plus atomic
   caller cutover.
4. Accept CLI isolation rules by **sensitivity/provenance** (including Shared Career Evidence), not
   workspace chrome alone; deny until verified.
5. Accept confirm ≠ share, egress consent, and cache/in-flight rules on employer switch.
6. Accept roadmap reconciliation: CE persistence → auth gate/policies → workspace shell →
   Professional Work MVP, without abandoning Company/Network sequence.
7. Defer live Workloom content import; treat Workloom skills as proposed until Particula pilot
   validation is recorded.

## Approval record

| Field                 | Value                                               |
| --------------------- | --------------------------------------------------- |
| Reviewer              | Vitalii Kasap                                       |
| Decision              | Approved (design PR merged)                         |
| Date                  | 2026-12-22 (Europe/Berlin)                          |
| Approved revision SHA | `52144d7ce092834367574b8df98cb016f39273c3`          |
| Design PR             | [#617](https://github.com/vitala89/applye/pull/617) |
| Implementation PR     | none                                                |

## Security and privacy posture

This design is privacy- and security-sensitive. Implementation must preserve desktop local-first /
BYOK, enforce permissions outside the model, treat imported Markdown/skills/docs as untrusted data,
and require human approval for evidence confirmation and any cross-system transfer. Details:
[threat-model.md](threat-model.md).
