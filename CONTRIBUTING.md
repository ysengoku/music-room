# Contributing

## Roles

Everyone full-stack + leads for each layer
- One back-end lead
- One mobile lead

Leads also work on features and review PRs with big changes.

**In all options:** one member is also the UI owner (shared components, colors, fonts; reviews UI in PRs).

### First phase (2 members)

The first 2 members build the base before others join:
- **Yuko** : UI design for main screens with Claude Design, UI base (colors, fonts, shared components)
- **Eldar** : repo, Makefile, CI, database, back-end architecture, basic API
- Both: app skeleton, database architecture

## Task flow

**Use GitHub Projects board**

1. Pick an issue from **Todo** on the board, assign yourself, and move it to **In progress**
2. Create a branch from `main` (see Team conventions)
3. Open a PR early (draft is OK), with "Closes #<issue>" in the description, and move the issue to **Review**
4. CI must pass, at least 1 reviewer approves
5. Merge into `main` and delete the branch. The issue closes and moves to **Done**

Board columns: Backlog → Todo → In progress → Review → Done

**Reviews**
- Back-end / mobile changes: the lead reviews if possible
- UI changes: the UI owner reviews

## Team conventions

| Topic | Rule | Example |
| -------- | -------- | -------- |
| Branches | `main` always works. One branch per issue | `feat/12-track-vote`, `fix/31-login-crash` |
| Commits | Conventional Commits | `feat(vote): add vote endpoint` |
| Pull requests | Linked issue, at least 1 reviewer, CI green before merge | `"Closes #12"` |
| Code style | Shared linter + formatter config in the repo | |
| Secrets | `.env` never committed. `.env.example` kept up to date | |

Dev environment setup: [docs/DEV_ENVIRONMENT.md](docs/DEV_ENVIRONMENT.md)
