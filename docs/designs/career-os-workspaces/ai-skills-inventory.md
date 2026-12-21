# AI Skills inventory and migration mapping

## Plane separation (mandatory)

| Plane                        | Location today                        | Audience                    | May access                                      | Must not                          |
| ---------------------------- | ------------------------------------- | --------------------------- | ----------------------------------------------- | --------------------------------- |
| **Product Skills**           | `libs/skills` + Rust loader           | End user in Applye          | User-selected local data via permissioned packs | Repo source, agent tools, secrets |
| **Development-agent Skills** | `.claude/skills`, Cursor rules/skills | Maintainers / coding agents | Repository under AGENTS.md                      | User career DB, employer notes    |
| **Workloom Skills**          | Workloom `skills/`                    | Owner’s Markdown pilot      | Permitted local Workloom workspace              | Auto-push into Applye             |

Never mix instruction files across planes. A Workloom “code-review” skill is **not**
`aif-code-review`. Product Code Review (meeting feedback draft) is a third, narrower workflow if ever
productized.

## Applye product skills (shipped, keep)

Audit before adding Professional Work skills. Preserve unless a measured consolidation wins.

| Skill                                             | Decision                                             | Notes                         |
| ------------------------------------------------- | ---------------------------------------------------- | ----------------------------- |
| `ping`                                            | **Keep**                                             | Health / plumbing             |
| `profile-compress`                                | **Keep**                                             | Token optimization primitive  |
| `job-scoring`                                     | **Keep**                                             | Core Job Search               |
| `job-identify`                                    | **Keep**                                             | Core Job Search               |
| `resume-tailoring`                                | **Keep**                                             | Cache marker already present  |
| `cv-import` / `profile-import`                    | **Keep**                                             | Import → proposals, not facts |
| `cv-generate-baseline` / `cv-gap-analysis`        | **Keep**                                             | Documents                     |
| `cover-letter-generate` / `cover-letter-tailor`   | **Keep**                                             | Documents                     |
| `import-tracklist`                                | **Keep**                                             | Tracking                      |
| `portal-answers`                                  | **Keep**                                             | Job Search                    |
| `followup`                                        | **Keep**                                             | Applications                  |
| `pitch`                                           | **Keep**; later **extend** via Communication Profile | Avoid duplicating Humanizer   |
| `onboarding-archetypes`                           | **Keep**; rename in UX to Job Search Onboarding      | Not Employer Onboarding       |
| `interview-hr` / `interview-technical` / `star-r` | **Keep**; later share Communication Profile          | Interview Intelligence        |

## Workloom → Applye product mapping

| Workloom skill     | Decision                   | Target Applye product skill / capability                                                    | Workspace scope                |
| ------------------ | -------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------ |
| Task router        | **Generalize**             | Deterministic `skill-router` metadata + thin optional LLM fallback                          | Shared                         |
| English Coach 2.0  | **Introduce** (phased)     | `english-coach` + versioned references under progressive load                               | Professional Work + Shared L&D |
| Humanizer          | **Introduce**              | `humanizer` product skill                                                                   | Shared                         |
| Vitalii Voice      | **Generalize**             | `personal-voice` + user Communication Profile preferences (not owner name in shipped skill) | Shared                         |
| Daily stand-up     | **Introduce**              | `daily-standup`                                                                             | Professional Work              |
| One-on-one         | **Introduce**              | `one-on-one`                                                                                | Professional Work              |
| Sprint planning    | **Introduce**              | `sprint-planning`                                                                           | Professional Work              |
| Sprint review      | **Introduce**              | `sprint-review`                                                                             | Professional Work              |
| Retrospective      | **Introduce**              | `retrospective`                                                                             | Professional Work              |
| Code review        | **Defer** as product skill | Too easy to confuse with agent code review; optional later “review feedback draft”          | Professional Work              |
| Weekly review      | **Introduce**              | `weekly-review`                                                                             | Professional Work / Shared     |
| Performance review | **Extend** + Evidence      | `performance-review` grounded on confirmed Career Evidence only                             | Professional Work + Shared     |

## Design-only skill specs in this PR

Inactive Markdown sketches may live under [skill-specs/](skill-specs/). They **must not** be wired
into `skills.rs` / `skill_source` until an approved implementation slice.

Initial sketches included:

- `personal-voice.md` — generalized voice contract
- `skill-router.md` — routing policy outline

Full English Coach reference corpus stays in Workloom until a dedicated import/licensing review;
this design preserves methodologies by **reference**, not wholesale copy of 30k+ token guides into
the Applye binary.

## Consolidation opportunities (Applye-internal)

| Opportunity                        | Action                                                        | Gate                                 |
| ---------------------------------- | ------------------------------------------------------------- | ------------------------------------ |
| Pitch + Humanizer + Personal Voice | Shared “expression” guidelines fragment; three entry skills   | Measure token + quality before merge |
| Interview skills + English Coach   | Complementary; do not merge                                   | Separate eval sets                   |
| Profile-compress reuse             | Professional Work context packs should call compress patterns | Implementation design                |

## Development-agent skills

Leave AIF set unchanged by this product design. No requirement to port Task Router into Claude Code
hooks. If a maintainer wants Workloom-like personal workflows while coding, that remains outside
Applye product runtime.
