# Threat Model — Career OS workspaces & AI Skills

**Status:** Required before implementation. Design-only. Desktop local-first / BYOK preserved.

## Assets

| Asset                                     | Sensitivity                       |
| ----------------------------------------- | --------------------------------- |
| Career Profile, Goals, Confirmed Evidence | High (personal)                   |
| CVs, cover letters, applications          | High                              |
| Employer journals, meeting notes, 1:1s    | Critical (employer/colleague)     |
| Communication Profile                     | Medium–High                       |
| AI API keys (OS keychain)                 | Critical                          |
| Product skill Markdown (bundled)          | Low integrity / High trust-anchor |
| User-imported Markdown / skills / docs    | Untrusted                         |
| Logs / error reports                      | Medium (leakage risk)             |

## Trust boundaries

```text
[User UI] --IPC--> [Rust commands / skill render / permission checks]
                         |
                         +--> [SQLite local DB]
                         +--> [AI provider or CLI]  (explicit user action)
                         +--> [Filesystem import/export] (explicit)
[Workloom Git / external files] ---> import path only after review
[Development agents]  =/=  product runtime
```

## Adversaries and scenarios

### 1. Cross-workspace / cross-company data isolation failure

- **Threat:** Journal from Employer A appears in Job Search AI or Employer B context.
- **Mitigations:** Active Professional Context; deny-by-default packs; gateway queries scoped by
  `employer_profile_id`; tests for negative access; no “load all notes” skill inputs.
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

- **Threat:** Context pack over-shares; MCP/tooling sends employer notes off-box.
- **Mitigations:** BYOK explicit invoke; show context summary before send where practical; no
  community MCP with desktop DB access without separate security review; deny network from webview
  for AI (existing architecture: AI from Rust).
- **Residual:** Any remote provider sees whatever the user approved — disclosure UX required.

### 5. Unauthorized tool execution / privilege escalation

- **Threat:** Model invents tool calls (send email, open URLs, run shell).
- **Mitigations:** Product skills are prompt-only in MVP; no tool loop unless separately designed;
  shell/MCP remain security-reviewed features; development-agent tools never exposed to product.

### 6. Context poisoning / unsafe memory

- **Threat:** Long-term memory stores injected content as “facts”.
- **Mitigations:** No autonomous memory writer; Career Evidence confirmation required; rejected
  evidence not reusable as fact; clear Active Context on employer switch.

### 7. Secrets, logs, telemetry, error leakage

- **Threat:** API keys, journal snippets in logs.
- **Mitigations:** No desktop telemetry by default; redact prompts in error logs; never log keychain
  secrets; Duty Watch / issues forbid personal data.

### 8. Insecure file import

- **Threat:** Path traversal, zip bombs, polyglot files.
- **Mitigations:** Validate paths inside chosen directory; size limits; type allowlists; parse in
  Rust with hard limits; no execute bit.

### 9. Dependency / supply chain

- **Threat:** Malicious npm/crates affecting AI or SQLite paths.
- **Mitigations:** Existing Dependabot process; no new deps in design PR; implementation PRs justify
  additions; pin and review AI-related crates.

### 10. Encryption, backup, restore, deletion

- **Threat:** Backup theft; incomplete delete.
- **Mitigations:** Rely on OS disk encryption guidance; existing backup/restore design; delete flows
  confirm scope (profile vs entire DB); document that VACUUM backup is full-DB.

### 11. Human-in-the-loop bypass

- **Threat:** Auto-confirm evidence; auto-transfer Workloom; auto-send stand-up.
- **Mitigations:** Structural — UI and domain forbid auto-confirm; transfer wizard requires review;
  skills are draft-only.

## Security design rules (enforce outside the LLM)

1. Deny by default for data access and side effects.
2. Minimum required context per skill invocation.
3. Untrusted content never overrides system policy, permissions, or tool allowlists.
4. Permissions checked in Rust/application before skill render and before provider call.
5. Separate product vs development-agent execution contexts permanently.
6. Never automatically transfer confidential employer data, source code, colleague information, or
   private meeting notes.

## Privacy review triggers for later implementation PRs

Workspaces, journals, employer profiles, Communication Profile, skill context packs, import/export,
Workloom transfer, and any MCP/tooling — all require privacy review under AGENTS.md.
