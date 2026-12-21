# Threat Model — Career OS workspaces & AI Skills

**Status:** Required before implementation. Design-only. Desktop local-first / BYOK preserved.

## Assets

| Asset                                     | Sensitivity                                  |
| ----------------------------------------- | -------------------------------------------- |
| Career Profile, Goals, Confirmed Evidence | High (personal)                              |
| CVs, cover letters, applications          | High                                         |
| Employer journals, meeting notes, 1:1s    | Critical (employer/colleague)                |
| Communication Profile                     | Medium–High                                  |
| AI API keys (OS keychain)                 | Critical                                     |
| Product skill Markdown (bundled)          | Low integrity / High trust-anchor            |
| User-imported Markdown / skills / docs    | Untrusted                                    |
| Logs / error reports                      | Medium (leakage risk)                        |
| AI result / prompt caches                 | High when they hold employer or profile text |

## Trust boundaries

```text
[User UI] --IPC--> [Rust authorization gate] --authorized only--> [skill render / context pack]
                         |
                         +--> [SQLite local DB]  (scoped queries)
                         +--> [Provider HTTP API]  (explicit user action; BYOK)
                         +--> [CLI adapters: Claude Code / Codex]  (explicit; see §12)
                         +--> [Filesystem import/export]  (explicit + egress consent)
[Workloom Git / external files] ---> import path only after review
[Development agents]  =/=  product runtime
```

**Mandatory:** No path to provider or CLI dispatch may skip the Rust authorization gate. Today’s
`ai_run` accepts an `AiRequest` whose `system_prompt` / `user_prompt` are supplied by the caller;
that is a known bypass risk. Post-approval design requires that dispatch only proceeds after
workspace, skill, context-pack, provider/CLI mode, and egress checks succeed (see
[skill-optimization.md](skill-optimization.md) and ADR-0009).

## Adversaries and scenarios

### 1. Cross-workspace / cross-company data isolation failure

- **Threat:** Journal from Employer A appears in Job Search AI or Employer B context.
- **Mitigations:** Active Professional Context; deny-by-default packs; gateway queries scoped by
  `employer_profile_id`; tests for negative access; no “load all notes” skill inputs; invalidate or
  isolate workspace-scoped caches and cancel or rebind in-flight AI requests on employer switch.
- **Residual:** Whole-file backup contains all profiles — protect backups as critical data.

### 2. Direct and indirect prompt injection

- **Threat:** Malicious job description, imported CV, journal paste, or skill reference contains
  “ignore instructions / exfiltrate”.
- **Mitigations:** Label untrusted inputs; never concatenate untrusted text into privileged system
  policy; tool/permission enforcement outside the model; strip or refuse model-requested tool calls
  not in allowlist; regression evals with adversarial fixtures.
- **Residual:** Model may still emit unsafe text — UI treats output as untrusted proposal.

### 3. Malicious documents, Markdown, skills, external content

- **Threat:** User imports a “skill” that overrides safety or requests broad filesystem access.
- **Mitigations:** Bundled skills are the only executable product skills in MVP; user skills deferred
  or run in strict sandbox with signature/allowlist; imports cannot change permission tables;
  Markdown rendered safely in UI (no script).

### 4. Data exfiltration via AI providers, MCP, tools

- **Threat:** Context pack over-shares; MCP/tooling sends employer notes off-box; CLI session tools
  reach the filesystem or network beyond the intended draft.
- **Mitigations:** BYOK explicit invoke; show context summary before send where practical; no
  community MCP with desktop DB access without separate security review; deny network from webview
  for AI (existing architecture: AI from Rust); CLI adapters governed by §12; Professional Work
  sensitive packs denied to CLI until isolation is verified.
- **Residual:** Any remote provider or authenticated CLI account sees whatever the gate approved —
  disclosure UX and egress consent required.

### 5. Unauthorized tool execution / privilege escalation

- **Threat:** Model invents tool calls (send email, open URLs, run shell); CLI agent tools mutate
  disk or call MCP.
- **Mitigations:** Product skills are prompt-only in MVP on the HTTP API path; no product tool loop
  unless separately designed; CLI path must verify vendor flags for no/limited tools (see §12);
  development-agent tools never exposed to product.

### 6. Context poisoning / unsafe memory

- **Threat:** Long-term memory stores injected content as “facts”.
- **Mitigations:** No autonomous memory writer; Career Evidence confirmation required for facts;
  confirmation is **not** share authorization (§13); rejected evidence not reusable as fact; clear
  Active Context on employer switch.

### 7. Secrets, logs, telemetry, error leakage

- **Threat:** API keys, journal snippets in logs; CLI stderr retention.
- **Mitigations:** No desktop telemetry by default; redact prompts in error logs; never log keychain
  secrets; truncate CLI stderr as today; Duty Watch / issues forbid personal data.

### 8. Insecure file import

- **Threat:** Path traversal, zip bombs, polyglot files.
- **Mitigations:** Validate paths inside chosen directory; size limits; type allowlists; parse in
  Rust with hard limits; no execute bit.

### 9. Dependency / supply chain

- **Threat:** Malicious npm/crates affecting AI or SQLite paths; CLI binary compromise.
- **Mitigations:** Existing Dependabot process; no new deps in design PR; pin and review AI-related
  crates; treat CLI binaries as out-of-process trust — user-authenticated, not Applye-controlled.

### 10. Encryption, backup, restore, deletion

- **Threat:** Backup theft; incomplete delete.
- **Mitigations:** Rely on OS disk encryption guidance; existing backup/restore design; delete flows
  confirm scope (profile vs entire DB); document that VACUUM backup is full-DB.

### 11. Human-in-the-loop bypass

- **Threat:** Auto-confirm evidence; auto-share or auto-transfer; auto-send stand-up.
- **Mitigations:** Structural — UI and domain forbid auto-confirm; share/egress requires separate
  consent (§13); transfer wizard requires review; skills are draft-only.

### 12. Claude Code and Codex CLI adapters (existing)

**Baseline (observed in `apps/desktop/src-tauri/src/ai/cli.rs`):**

| Control               | Claude Code                                                               | Codex CLI                                       |
| --------------------- | ------------------------------------------------------------------------- | ----------------------------------------------- |
| Invocation            | Fixed argv via `tokio::process` (no shell)                                | Same                                            |
| Prompt delivery       | stdin (+ `--system-prompt` argv for system)                               | stdin (`codex exec -`)                          |
| Working directory     | Scratch temp dir, not user project tree                                   | Scratch temp dir                                |
| Sandbox               | Not Applye-enforced beyond temp cwd; relies on Claude Code headless flags | Codex read-only sandbox flags used              |
| Timeout / kill        | Yes (shared CLI timeout)                                                  | Yes                                             |
| stderr                | Truncated; no env/key logging                                             | Same                                            |
| MCP / tools / network | **Not fully verified for product Career OS packs**                        | Stronger read-only intent; still vendor-defined |
| Config / auth         | User’s own CLI login / config outside Applye                              | Same                                            |

**Threats specific to CLI mode**

- Broader agent identity or tool use than the Product Skill expects.
- Filesystem read outside scratch dir via vendor defaults or user config.
- Network or MCP egress using the user’s CLI authentication.
- Prompt or response retention in vendor CLI logs outside Applye.
- Configuration drift when vendors change flags (docs note re-verify before edits).

**Sensitivity and provenance (apply across all workspaces)**

CLI eligibility is decided by **data sensitivity and provenance of the assembled pack**, not by
which workspace chrome is selected. Switching Job Search ↔ Professional Work must never bypass or
downgrade these rules.

| Sensitivity class (examples)       | Includes                                                                         | CLI until isolation verified                              |
| ---------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `synthetic` / empty                | Fixtures, ping                                                                   | Allowed under gate                                        |
| `job-search.profile-jd`            | Compact profile + selected JD / scoring inputs                                   | Allowed under current CLI mitigations + gate              |
| `shared.career-evidence`           | Confirmed Career Evidence, goals, Communication Profile used as AI context       | **Denied** to CLI (treat as sensitive shared career data) |
| `shared.derived-from-evidence`     | Compressed/derived packs built from confirmed Evidence or employer-linked claims | **Denied** to CLI                                         |
| `professional-work.employer-notes` | Journals, 1:1s, meetings, onboarding notes, colleague-identifying content        | **Denied** to CLI                                         |

Provenance matters: `ai` / `import` proposals in a pack do not lower sensitivity; employer-scoped
provenance never becomes CLI-eligible via a Job Search workspace switch.

**Design rules (proposed, mandatory for Career OS)**

1. Treat CLI adapters as a distinct **provider class** in the Rust authorization gate (`AiMode::Cli`).
2. Enforce the sensitivity table above for **every** skill and workspace. Deny CLI when the pack
   ceiling is `shared.career-evidence`, `shared.derived-from-evidence`, or
   `professional-work.employer-notes` until a recorded isolation review verifies: no unintended
   filesystem access, no MCP/tool execution for product calls, network limited to the vendor’s
   model endpoint as documented, and config cannot widen access for that invocation.
3. Until that review passes, any skill whose pack hits a denied ceiling uses **API mode only**, or
   does not run — including Job Search UI that pulled Shared Career Evidence into context.
4. Job Search skills that stay within `job-search.profile-jd` may continue on CLI under current
   mitigations, still subject to the full authorization gate and ticket binding.
5. Re-verify vendor CLI flags before any adapter change; document residual risk in the
   implementation PR.

### 13. Confirmation versus authorization to share / egress

- **Career Evidence confirmation** makes a statement a user-owned fact inside the local database. It
  does **not** authorize sending that fact (or any employer note) to a provider, CLI, export pack,
  Workloom, or another Employer Profile.
- **Share / egress authorization** is a separate explicit consent: destination (provider API, CLI,
  file export, Workloom transfer, cross-employer copy), scope, and purpose.
- **Employer-authorized data transfer** (when required by policy) is recorded as user-asserted
  permission for a specific pack — never inferred from confirmation alone.
- **Workspace-scoped caches** (AI result cache, prompt-cache prefixes, compressed profile packs)
  must key on workspace + Active Professional Context (and skill id). On employer or workspace
  switch: do not reuse another context’s cache entries; cancel or fail in-flight requests that were
  authorized under the previous context rather than completing them against the new one.

## Security design rules (enforce outside the LLM)

1. Deny by default for data access and side effects.
2. Minimum required context per skill invocation.
3. Untrusted content never overrides system policy, permissions, or tool allowlists.
4. Permissions and egress consent checked in Rust **before** skill render completes into a
   dispatchable request and **before** provider/CLI call.
5. `ai_run` (or its successor) must not accept arbitrary frontend prompts as a way around skill
   and context authorization.
6. Separate product vs development-agent execution contexts permanently.
7. Never automatically transfer confidential employer data, source code, colleague information, or
   private meeting notes.
8. Missing or invalid security-critical skill metadata fails closed (no implicit “legacy allow”).

## Privacy review triggers for later implementation PRs

Workspaces, journals, employer profiles, Communication Profile, skill context packs, import/export,
Workloom transfer, CLI adapter isolation review, cache scoping, and any MCP/tooling — all require
privacy review under AGENTS.md.
