# Proposed roadmap reconciliation

## Owner-requested sequence

1. Complete required Career Evidence foundations.
2. AI Skills audit, consolidation and optimization design _(this PR)_.
3. Workspace Architecture and Security Design _(this PR)_.
4. Minimal workspace switching.
5. Professional Work MVP: Employer Onboarding + daily journal.
6. Reusable learning and communication workflows.
7. Career Evidence integration into Professional Work.
8. Explicit, privacy-preserving Workloom data transfer.
9. Further expansion from validated needs.

## Current approved sequence (CURRENT_STATE / ADR-0006)

```text
Career Evidence domain (done)
→ Career Evidence desktop persistence (approved design; #597 open)
→ Career Profile / Evidence UI
→ AI Career Discovery
→ Career Stories / Ownership
→ Role Discovery
→ Company foundation → Company Hub → Evidence & Freshness → Company Research
→ Network CRM → Interview Intelligence → Community Intelligence
```

Plus proposed AI-first learning strategy (#611) **without** changing execution order by itself.

## Recommended reconciled sequence

Do **not** silently abandon Company/Network commitments. Interleave Career OS foundations so
Professional Work can ship without waiting for Company Hub.

| Phase | Work                                                                           | Relationship to prior plan                                                     |
| ----- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| P0    | Land Career Evidence persistence (#597 fix/merge)                              | Unchanged prerequisite                                                         |
| P0b   | Owner approve this Career OS design revision                                   | New gate                                                                       |
| P1    | Authorization gate + explicit policies for all 19 skills; CLI isolation review | Closes `ai_run` bypass; fail-closed metadata; does not replace Profile UI      |
| P2    | Minimal workspace shell (switcher + empty Professional Work home)              | New; after or with P1 gate                                                     |
| P3    | Professional Work MVP: Employer Profile + journal (+ templates)                | New strategic priority; API-mode AI only for sensitive packs until CLI cleared |
| P4    | Communication skills: Humanizer + Personal Voice + stand-up/1:1                | Candidate workflows; promote further after Particula pilot evidence            |
| P5    | Career Profile / Evidence UI (Job Search)                                      | Restored prior step — still required                                           |
| P6    | Wire achievements / performance-review to confirmed Evidence; confirm≠share UX | Bridges P3 and Evidence                                                        |
| P7    | English Coach pack (mode loads all required references)                        | L&D; aligns with #611 themes                                                   |
| P8    | Explicit Workloom transfer wizard + egress consent                             | After MVP need; never auto-sync                                                |
| P9    | AI Career Discovery, Stories, Role Discovery                                   | Resume prior Career Intelligence track                                         |
| P10+  | Company → Network → Interview → Community                                      | Unchanged dependency order among themselves                                    |

### Explicit reprioritization (needs Owner ack)

| Change                                              | Why                                                                                        | What is not abandoned                               |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| Professional Work MVP before Company foundation     | Owner strategic priority; Workloom **proposed** dogfooding (pilot validation still future) | Company Hub still required for Company Intelligence |
| Auth gate + skill policies before Profile UI        | Close prompt bypass; fail-closed security metadata                                         | Profile UI still before AI Career Discovery         |
| Learning/communication workflows before Network CRM | Shared L&D/Communication deliver value earlier                                             | Network CRM remains on roadmap                      |
| Workloom transfer late                              | Privacy risk; MVP first                                                                    | Boundary remains: no auto-sync ever                 |

## Dependency graph (summary)

```text
CE persistence ──┬──> CE Profile UI ──> AI Career Discovery ──> …
                 │
                 ├──> Evidence-backed performance review (P6)
                 │
this design ──> auth gate + policies (P1) ──> workspace shell (P2) ──> PW MVP (P3)
                         │
                         └──> CLI isolation review (P1b)
                                         │
                                         └──> communication/L&D skills (P4,P7)
                                                    │
                                                    └──> Workloom transfer (P8)
```

## Effort bands (T-shirt, not calendar)

| Slice                             | Effort | Risk                       |
| --------------------------------- | ------ | -------------------------- |
| Approve design                    | S      | Low                        |
| CE persistence land               | M      | Medium (conflicts on #597) |
| Auth gate + 19 skill policies     | M–L    | High (AI IPC / security)   |
| CLI isolation review              | S–M    | High (privacy)             |
| Workspace shell                   | M      | Medium (nav/a11y)          |
| PW MVP journal + employer profile | L      | High (privacy)             |
| Communication skills set          | M–L    | Medium                     |
| English Coach pack                | L      | Medium (tokens)            |
| Workloom transfer                 | L      | High (privacy)             |

## Success metrics (product)

- User can open both workspaces without employment-status gates.
- Zero cross-employer AI context leaks in isolation tests (N3–N8).
- Arbitrary prompt dispatch denied (N1).
- Stand-up/journal drafts require no invented facts in evals.
- Token budgets for English Coach modes stay within declared maxima while loading all mode-required references.
- Career Evidence confirmation remains the only path to local “facts”; share requires separate consent.
