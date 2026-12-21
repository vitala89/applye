# Current-state and duplication analysis

Discovery against `origin/main` (HEAD during design: `d8e6044b`) and Workloom via GitHub API
(private repo; git clone credentials unavailable in this environment — contents read through
`cursor-github`). Distinguish **shipped**, **approved design**, **open implementation**, and
**proposal**.

## Plan check findings

| Check                  | Finding                                                                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Roadmap seat           | Extends ADR-0006 Career Intelligence + Owner-approved Career OS mission; not a silent replacement of Company/Network sequence |
| Already shipped        | Job-search desktop; 19 product skills; Career Evidence domain; AI learning strategy docs                                      |
| State freshness        | `CURRENT_STATE.md` header still “As of 2026-10-19”; missing #610/#611 and open #597                                           |
| Feature index          | Career Evidence persistence still “Planned / not started” while #597 is open and conflicted                                   |
| Privacy/security       | Yes — workspaces, employer isolation, AI skills, Workloom transfer                                                            |
| Validation for this PR | Documentation-only matrix                                                                                                     |

## Open PRs relevant to this design

| PR                                                                                      | Status                          | Relevance                                                         |
| --------------------------------------------------------------------------------------- | ------------------------------- | ----------------------------------------------------------------- |
| [#597](https://github.com/vitala89/applye/pull/597) Career Evidence desktop persistence | Open, merge conflicts (`dirty`) | Required foundation before Professional Work evidence integration |
| [#610](https://github.com/vitala89/applye/pull/610) compact web changelog               | Merged                          | Unrelated product surface                                         |
| [#611](https://github.com/vitala89/applye/pull/611) AI-first learning strategy          | Merged                          | Strategy overlaps L&D / English / Interview Intelligence          |
| Dependabot PRs                                                                          | Open                            | Out of scope                                                      |

## Implemented capabilities (desktop)

| Area                           | Status                     | Notes                                                           |
| ------------------------------ | -------------------------- | --------------------------------------------------------------- |
| Job discovery & scoring        | Shipped                    | Discover + job-scoring / job-identify skills                    |
| Application tracking           | Shipped                    | Pipeline, follow-ups                                            |
| CV / Cover Letter              | Shipped                    | Library, generate/tailor skills                                 |
| Interview prep generation      | Shipped                    | `interview-hr`, `interview-technical`, `star-r`                 |
| Candidate Profile              | Shipped                    | Not yet Career Evidence–backed UI                               |
| Career Evidence domain         | Shipped (#590)             | Nominal type; lifecycle pure functions                          |
| Career Evidence persistence    | Approved design; #597 open | Not on `main`                                                   |
| Career Profile / Evidence UI   | Not started                | After persistence                                               |
| Company / Network / Community  | Accepted direction         | No desktop tables                                               |
| Professional Work workspace    | Not started                | Proposed here                                                   |
| Learning curricula runtime     | Proposed (#611)            | Docs only                                                       |
| Workspace switcher             | Not started                | Single job-search shell today                                   |
| Product skill metadata/routing | Partial                    | Frontmatter + name match; no workspace scope / progressive refs |
| Development-agent skills       | Shipped tooling            | `.claude/skills`, AIF set — separate plane                      |

## Workloom (reference project)

Workloom is a **Markdown-first personal Work & Career OS** pilot (W0). It is not an Applye app
runtime. Structure: `companies/`, `personal/`, `skills/`, `templates/`, privacy rules, Design First
roadmap W0–W6. Explicit privacy: no employer secrets in Git; local workspace for journals;
AI drafts only; no automatic sync.

**Validation status:** Skills and templates below are **proposed** Workloom workflows. They are not
Applye-validated. A future **Particula** personal onboarding pilot (Workloom W1) may produce
validation evidence for individual workflows; until then, do not claim dogfooding-validated product
readiness in Applye.

Reusable product-oriented skills observed (proposed):

| Workloom skill                   | Depth                   | Applye overlap                                                     |
| -------------------------------- | ----------------------- | ------------------------------------------------------------------ |
| Task router                      | Routing policy          | New product need (deterministic preferred)                         |
| English Coach 2.0                | Deep + large references | No product skill; L&D strategy mentions language                   |
| Humanizer                        | Expression rewrite      | Partial overlap with Voice-DNA idea / pitch tone                   |
| Vitalii Voice                    | Owner-specific voice    | Must generalize → Communication Profile / Personal Voice           |
| Daily stand-up                   | Thin workflow           | None                                                               |
| One-on-one                       | Thin workflow           | None                                                               |
| Sprint planning / review / retro | Thin workflows          | None                                                               |
| Code review                      | Thin workflow           | Overlaps **development-agent** `aif-code-review` — different plane |
| Weekly review                    | Thin workflow           | None                                                               |
| Performance / career review      | Thin workflow           | Ties to Career Evidence / achievements                             |

Templates (daily, 1:1, demo, learning, English session, weekly, achievement, retrospective) are
useful UX contracts for Professional Work MVP — as **design references**, not imported content.

## Duplication and conflict risks

1. **Two “skill” meanings** — Applye product prompts (`libs/skills`) vs AIF/agent skills
   (`.claude/skills`) vs Workloom Markdown skills. Mixing them would confuse permissions and
   execution context. Design rule: three planes, product runtime only loads product skills.
2. **Code review skill** — Workloom’s user-facing meeting prep vs Applye’s repo review agent skill.
   Do not consolidate into one artifact.
3. **Onboarding** — Applye `onboarding-archetypes` is first-run job-search setup; Professional Work
   “Company Onboarding (30/60/90)” is a different domain. Keep names distinct in ubiquitous language
   (**Job Search Onboarding** vs **Employer Onboarding**).
4. **Learning & Development** — Appears in shared capabilities, Professional Work modules, Interview
   Intelligence, and the #611 brief. One ownership story needed (see workspace design).
5. **Voice / Communication** — Workloom Vitalii Voice + FEATURE_INDEX “Voice-DNA” idea + domain term
   Communication Profile. Consolidate under Communication Profile + configurable Personal Voice.
6. **Journal commands** — Architecture Stabilization removed dormant journal IPC (#587). Professional
   Work daily journal must not revive deleted commands without a new approved design; treat as new
   feature surface.
7. **Career Evidence vs Practice outcomes** — #611 already separates practice, self-report, and
   confirmed Evidence. Professional Work achievements must obey the same confirmation workflow.
8. **Intentloom** — Workloom mentions optional future adapter; Applye already has provider API + CLI
   bridge. Do not introduce a second agent runtime.

## Missing foundations (blockers for later slices)

1. Career Evidence desktop persistence on `main` (approve/fix #597).
2. Product skill contract extension (workspace scope, permissions, progressive refs) — design here;
   implement after approval.
3. Workspace shell and navigation model — design here.
4. Employer profile isolation model and threat model — design here.
5. Communication Profile persistence (vocabulary exists; no full product model).
6. Explicit Workloom transfer protocol — later design revision after MVP need is proven.

## Architectural risks if implemented naively

| Risk                                  | Mitigation in this design                                          |
| ------------------------------------- | ------------------------------------------------------------------ |
| New Nx libraries per workspace        | Keep logical contexts; shell + feature modules only when justified |
| Second AI runtime                     | Extend existing Rust skill render + `ai_run` path                  |
| Cross-employer context bleed          | Deny-by-default data scopes; active Employer Profile               |
| Prompt injection via journals/skills  | Untrusted data labeling; permissions outside LLM                   |
| Token blow-up from English Coach refs | Progressive section loading; router budgets                        |
| Abandoning Company Intelligence       | Roadmap reconciliation, not deletion                               |
| Stale CURRENT_STATE misleading agents | Correct in this PR’s state update                                  |

## Recommended Owner attention

- Resolve #597 conflicts and land Career Evidence persistence before Professional Work data.
- Approve or amend this design’s workspace and skill-plane decisions before any shell UI work.
- Treat Workloom as a proposal and future validation lab; promote workflows only after Particula
  pilot evidence and Design First approval.
