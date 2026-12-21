# Acceptance criteria

## Design PR acceptance (this PR)

| ID  | Criterion                                                                                        |
| --- | ------------------------------------------------------------------------------------------------ |
| D1  | Design package under `docs/designs/career-os-workspaces/` with README index and Mermaid diagrams |
| D2  | Distinguishes shipped / approved / open / proposed; notes stale CURRENT_STATE and #597           |
| D3  | Workloom boundary documented: no Workloom desktop app; no auto-sync                              |
| D4  | Product vs development-agent skill planes separated                                              |
| D5  | Workloom skills mapped: reuse / extend / consolidate / generalize / introduce / defer            |
| D6  | Vitalii Voice generalized to Personal Voice / Communication Profile                              |
| D7  | English Coach methodologies listed for preservation with progressive loading                     |
| D8  | Threat model covers isolation, injection, exfil, tools, memory, secrets, supply chain, HITL      |
| D9  | Test/eval strategy risk-based and Validation Matrix aligned                                      |
| D10 | Roadmap reconciles Owner sequence with Career Evidence / Company track                           |
| D11 | Draft ADRs present; no production runtime/schema changes in the PR                               |
| D12 | Docs quality gates run and recorded; PR asks for Owner approval and does not merge itself        |

## Post-approval implementation gates (future PRs)

| ID  | Criterion                                                                               |
| --- | --------------------------------------------------------------------------------------- |
| I1  | Named design revision SHA recorded as Approved before coding                            |
| I2  | Career Evidence persistence on `main` before Evidence-backed Professional Work features |
| I3  | Permissions enforced outside the LLM                                                    |
| I4  | Workspace switcher does not restrict access by employment status                        |
| I5  | Cross-employer isolation tests pass                                                     |
| I6  | New product skills inactive until explicitly wired with evals                           |
| I7  | No Intentloom/second runtime without separate ADR                                       |
| I8  | Workloom transfer only via explicit reviewed flow                                       |

## Accessibility (workspace shell — future)

| ID  | Criterion                                                          |
| --- | ------------------------------------------------------------------ |
| A1  | Workspace control keyboard operable with accessible name/state     |
| A2  | Focus management on switch; AT announcement                        |
| A3  | Context/status not color-only; themes and reduced motion respected |
