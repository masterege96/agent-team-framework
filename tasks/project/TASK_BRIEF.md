# Task project: one-command Phase 0 setup (scripts/setup-repo.sh)

| Field | Value |
|-------|-------|
| State | IN_REVIEW |
| Owner role | devops-cicd |
| Branch | `claude/project-thread-hzx9zo` (verify.sh reads the task id `project` from it) |
| Depends on | template 0.1.1 |

## Goal

The repo owner runs one command on their own computer, with their own `gh` login, and gets a repo made from the
template to `bootstrap-check: PASS` (all of Phase 0 except Supabase), without handing any key to an agent.

## Acceptance criteria

- [x] AC1: a fresh public repo gets labels, main-only `merge-gate` and `production` environments, read-only workflow
  token, the `allow-gate` Actions policy, the merge-gate App (manifest, Create + Install clicks), branch protection,
  and ends with bootstrap-check PASS.
- [x] AC2: the App key goes only to the `merge-gate` secret `GATE_APP_PRIVATE_KEY`; it is never printed or written to a
  file.
- [x] AC3: a second run changes nothing it already set (branch protection is re-applied).
- [x] AC4: `--dry-run` changes nothing and opens no browser.
- [x] AC5: org-owned repo, private repo on the Free plan, or uncommitted changes before the bootstrap: stops before any
  change.
- [x] AC6: an App installation that reaches more than this repo (or all repos) stops before branch protection. Right
  after the App is made, the check uses the App's own token (JWT signed with the key while it is still in memory;
  `/user/installations` doesn't work with a gh login). On a later run the person checks the settings page and answers.

Tests: `tests/integration/setup-repo.test.ts`.

## Scope

**Allowed paths** (`tasks/**` is always allowed):

```
scripts/setup-repo.sh
scripts/bootstrap-new-project.sh
tests/integration/bootstrap-new-project.test.ts
tests/integration/setup-repo.test.ts
tests/integration/setup-repo-stubs.ts
README.md
CHANGELOG.md
```

**Out of scope:** `bootstrap-check.sh` (used as it is). `bootstrap-new-project.sh`: only lesson Lproject.3 (Enter at the production URL means not decided).
