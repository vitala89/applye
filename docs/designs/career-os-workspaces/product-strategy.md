# Updated product strategy — Career Intelligence OS

**Status:** Proposed strategic update for Owner approval. Does not replace ADR-0006/0007; extends them.

## Mission

Applye becomes a **Career Intelligence OS**: privacy-first support across job search **and**
professional work, without forcing the user into a single employment mode.

Employment status must **not** gate workspace access. A employed user may continue Job Search; a
job seeker may use Professional Work for learning, communication practice, or preparation for a
future employer profile.

## Two workspaces (simultaneous)

### Job Search Workspace

Maps largely to today’s desktop product plus accepted Career/Company/Network/Interview direction:

- Job Discovery and Application Tracking
- Company & Network Intelligence (accepted, mostly unbuilt)
- CV and Cover Letter
- Interview Preparation
- Career Transition tooling (goals, evidence-backed positioning)

### Professional Work Workspace

New product surface **proposed** from Workloom Markdown workflows (not yet pilot-validated in
Applye; Particula W1 validation is future):

- Employer Onboarding (30/60/90) — distinct from Job Search Onboarding
- Daily Journal and Personal Tasks
- Stand-up, Meetings, 1:1, Sprint Planning and Review, Retrospective
- Learning & Development (shared capability; Professional Work is a primary consumer)
- English and Communication Coach
- Achievements and Performance Review preparation

## Shared capabilities

Available from either workspace with consistent domain meaning:

| Capability              | Notes                                                             |
| ----------------------- | ----------------------------------------------------------------- |
| Career Profile          | User-owned; not employer-owned                                    |
| Career Evidence         | Confirmation lifecycle; AI proposals are not facts                |
| Skills and Competencies | Distinct from product/agent “skills” terminology in UI copy       |
| Career Goals            | Portable across employers                                         |
| Learning & Development  | Shared; Interview Intelligence and Professional Work both consume |
| Communication Profile   | Preferences + Personal Voice configuration                        |
| AI Assistance           | Opt-in, BYOK/CLI, human decides                                   |

## Workloom boundary (non-negotiable)

- Workloom remains a personal Markdown-first system for daily work, learning, experiments, and
  **future** validation of AI Skills (Particula pilot), distinct from merely documenting proposals.
- **Do not** develop a separate Workloom desktop application.
- **Proposed** Workloom workflows may inform Applye design; only **pilot-validated** workflows should
  be described as validated. Promotion still requires Design First → Owner approval.
- Transfer of permitted professional evidence is **explicitly user-initiated and reviewed**, with
  egress consent separate from Career Evidence confirmation.
- **Never** automatically synchronize private or employer-related data.
- Workloom Git must not become an Applye import source by default.

## Platform boundaries

| Surface                  | Role                                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| Desktop (`apps/desktop`) | Local-first Career OS shell; SQLite source of truth; BYOK/CLI AI                                |
| Web (`apps/web`)         | Landing/docs today; account-backed intelligence later (ADR-0007) — no silent desktop sync       |
| Mobile                   | No target directory yet (`docs/mobile-target.md`); capture/reminders only after separate design |

Shared pure domain stays in `libs/core`. Desktop presentation does not inject gateways (ADR-0005).

## Principles that still win

1. Augmentation, not automation — drafts and proposals; human confirms.
2. Local-first desktop trust model preserved.
3. Token-frugal AI; deterministic routing where practical.
4. Honesty over inflation — no invented experience.
5. Privacy & legality first — especially employer and colleague data.

## Relationship to AI-first learning brief (#611)

The learning brief remains a proposed curriculum/intelligence strategy. This Career OS design
supplies the **workspace and skill-runtime home** for communication/L&D workflows without committing
to playgrounds, hosted learning catalogs, or web backends. Execution order remains dependency-aware
([roadmap.md](roadmap.md)).
