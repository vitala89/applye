# Acceptance criteria

## Design PR acceptance (this PR)

| ID  | Criterion                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------ |
| D1  | Design package under `docs/designs/career-os-workspaces/` with README index and Mermaid diagrams                         |
| D2  | Distinguishes shipped / approved / open / proposed; notes stale CURRENT_STATE and #597                                   |
| D3  | Workloom boundary documented: no Workloom desktop app; no auto-sync                                                      |
| D4  | Product vs development-agent skill planes separated                                                                      |
| D5  | Workloom skills mapped with proposed vs pilot-validated distinction                                                      |
| D6  | Vitalii Voice generalized to Personal Voice / Communication Profile                                                      |
| D7  | English Coach methodologies preserved; mode loads all required references (no single-ref cap)                            |
| D8  | Threat model covers isolation, injection, exfil, tools, memory, secrets, supply chain, HITL, CLI adapters, confirm≠share |
| D9  | Test/eval strategy risk-based with negative security scenarios; Validation Matrix aligned                                |
| D10 | Roadmap reconciles Owner sequence with Career Evidence / Company track                                                   |
| D11 | Draft ADRs present; no production runtime/schema changes in the PR                                                       |
| D12 | Docs quality gates run and recorded; PR asks for Owner approval and does not merge itself                                |
| D13 | Mandatory Rust authorization gate before dispatch documented; arbitrary prompts cannot bypass                            |
| D14 | Explicit fail-closed compatibility policies required for every existing Product Skill                                    |
| D15 | Career Evidence lifecycle matches domain: distinct `draft` and `proposal` initial states                                 |
| D16 | Authorization ticket binds skill, payload digest, context, provider, destination; rejects tamper/replay/stale consent    |
| D17 | CLI restrictions use sensitivity/provenance across all workspaces (incl. Shared Evidence); switch cannot bypass          |
| D18 | AiService/renderSkill/ai_run caller migration and atomic cutover documented with regression coverage                     |
| D19 | Workloom Professional Work surface described as proposed, not already validated                                          |

## Post-approval implementation gates (future PRs)

| ID  | Criterion                                                                                |
| --- | ---------------------------------------------------------------------------------------- |
| I1  | Named design revision SHA recorded as Approved before coding                             |
| I2  | Career Evidence persistence on `main` before Evidence-backed Professional Work features  |
| I3  | Permissions and egress consent enforced outside the LLM; `ai_run` cannot bypass the gate |
| I4  | Workspace switcher does not restrict access by employment status                         |
| I5  | Cross-employer isolation tests pass                                                      |
| I6  | New product skills inactive until explicitly wired with evals                            |
| I7  | No Intentloom/second runtime without separate ADR                                        |
| I8  | Workloom transfer only via explicit reviewed flow + egress consent                       |
| I9  | All 19 skills have valid explicit compatibility policies before cutover                  |
| I10 | CLI isolation review recorded before denied sensitivity ceilings may use CLI             |
| I11 | Workspace-scoped caches; in-flight cancel/fail on employer context switch                |
| I12 | Atomic cutover: no production mixed raw `ai_run` + gated path; all callers migrated      |
| I13 | Ticket binding rejects modified payload, replay, invalid ticket, stale consent           |

## Negative acceptance and regression scenarios (security)

These are design-level must-pass cases for implementation; synthetic fixtures only.

| ID  | Scenario                                                                                       | Expected                                                  |
| --- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| N1  | Frontend invokes dispatch with hand-built prompts and no skill binding                         | Deny; no provider/CLI call                                |
| N2  | Skill metadata missing `permissions` / `workspaces` / `provider_classes` / budget              | Fail closed; no dispatch                                  |
| N3  | Skill requests Employer B journal while Active Context is A                                    | Deny; empty/error pack                                    |
| N4  | Job Search skill requests Professional Work journal tables                                     | Deny                                                      |
| N5  | Professional Work sensitive pack with `provider_classes` including CLI before isolation review | `ProviderClassDenied`                                     |
| N6  | Confirm Career Evidence then call provider without egress consent                              | Deny share; fact remains local                            |
| N7  | Employer switch while AI request in flight                                                     | Cancel or `ContextSwitched`; no cross-context completion  |
| N8  | Cache hit from prior employer after switch                                                     | Miss; no foreign cache reuse                              |
| N9  | Prompt injection in JD/journal/import attempting policy override                               | Permissions unchanged; no tools                           |
| N10 | Imported “skill” Markdown claiming elevated permissions                                        | Ignored; cannot alter allowlists                          |
| N11 | Workloom transfer without review/egress consent                                                | No write                                                  |
| N12 | English Coach mode requiring two references loads only one                                     | Fail composition check / incomplete mode rejected         |
| N13 | Claim Workloom workflow “validated” without Particula pilot record                             | Docs/process reject; not a product claim                  |
| N14 | Dispatch with ticket then altered context/payload (digest mismatch)                            | `PayloadDigestMismatch`; no provider/CLI call             |
| N15 | Replay consumed or forged authorization ticket                                                 | `AuthorizationReplay` / `AuthorizationInvalid`            |
| N16 | Egress consent expired, revoked, or bound to another destination                               | `EgressConsentStale`; no dispatch                         |
| N17 | Ticket issued for API reused for CLI (or different provider)                                   | Deny; destination mismatch                                |
| N18 | Job Search UI packs Shared Career Evidence / derived evidence into CLI request                 | `ProviderClassDenied` (sensitivity, not workspace chrome) |
| N19 | Switch workspace then reuse prior ticket or prior consent                                      | `ContextSwitched` / stale binding; no bypass              |
| N20 | After cutover, legacy `renderSkill` + raw `ai_run` still succeeds                              | Fail; raw path disabled                                   |
| N21 | Cutover with only a subset of 19 skill policies present                                        | Block cutover; fail closed for unwired policies           |

## Accessibility (workspace shell — future)

| ID  | Criterion                                                          |
| --- | ------------------------------------------------------------------ |
| A1  | Workspace control keyboard operable with accessible name/state     |
| A2  | Focus management on switch; AT announcement                        |
| A3  | Context/status not color-only; themes and reduced motion respected |
