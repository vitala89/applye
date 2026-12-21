# Project plan (Design First)

Per [PLANNING.md](../../product/PLANNING.md) and DESIGN_FIRST.

### Planning Review Summary

1. **Request type:** Strategic architecture / product design
2. **Recommended status:** Needs Owner approval (design review)
3. **Priority:** P0 (Owner-declared strategic)
4. **Effort:** XL overall program; this deliverable S–M (docs only)
5. **Risk:** High (privacy, employer data, AI)
6. **Impact:** High
7. **Owner mode:** Vitalii / AI-assisted design
8. **Should create/update feature brief:** yes (pointer from FEATURE_INDEX)
9. **Should update FEATURE_INDEX.md:** yes
10. **Should update CURRENT_STATE.md:** yes
11. **Recommended next action:** Owner review/approve this design revision; resolve #597
12. **Stop condition:** Design PR open, docs gates green, no production code, await approval

## Scope

Documentation and diagrams for Career OS workspaces, AI Skills optimization, threat model, tests,
roadmap. No production implementation.

## SWOT (strategic)

|                   |                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------- |
| **Strengths**     | Shipped job-search desktop; versioned skills; CE domain; Design First culture; Workloom pilot |
| **Weaknesses**    | CE persistence not on main; CURRENT_STATE drift; no workspace shell; skill metadata limited   |
| **Opportunities** | Dogfood Professional Work; promote validated skills; deepen L&D/#611 without new runtime      |
| **Threats**       | Cross-employer leaks; prompt injection; scope explosion; abandoning Company track perception  |

## RACI

| Activity                  | Vitalii (Owner) | Design PR agent | Future implementer | Reviewer |
| ------------------------- | --------------- | --------------- | ------------------ | -------- |
| Approve strategy/design   | A/R             | C               | I                  | C        |
| Land CE persistence       | A               | I               | R                  | C        |
| Implement slices          | A               | I               | R                  | R        |
| Security/privacy sign-off | A               | C               | R                  | R        |

## Dependencies

- Owner approval of this revision.
- #597 merge (for Evidence-backed Professional Work).
- No new paid services required for design.

## Exit criteria for this design task

See [acceptance-criteria.md](acceptance-criteria.md) D1–D12.
