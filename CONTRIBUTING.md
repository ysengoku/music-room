# Contributing

## Roles

Everyone full-stack + leads for each layer
- One back-end lead
- One mobile lead

Leads also work on features and review PRs with big changes.

### First phase (2 members)

The first 2 members build the base before others join:
- **Yuko** : UI design for main screens with Claude Design, UI base (colors, fonts, shared components)
- **Eldar** : Makefile, CI, database, back-end architecture, basic API
- Both: app skeleton, database architecture

## Task flow

**Use [GitHub Projects board](https://github.com/users/ysengoku/projects/8)**

1. Pick an issue from **Todo** on the board, assign yourself, and move it to **In progress**
2. Create a branch from `main` (see Team conventions)
3. When the work is ready, open a PR (fill in the template, including the linked issue) and move the issue to **Review** on the board.
   For big or uncertain changes, you can open a draft PR earlier to get feedback.

4. CI must pass, at least 1 reviewer approves
5. Merge into `main` and delete the branch. The issue closes and moves to **Done**

Board columns: Backlog → Todo → In progress → Review → Done

**Reviews**
- Back-end / mobile changes: the lead reviews if possible

## Team conventions

| Topic | Rule | Example |
| -------- | -------- | -------- |
| Branches | `main` always works. One branch per issue | `feat/12-track-vote`, `fix/31-login-crash` |
| Commits | Conventional Commits | `feat(vote): add vote endpoint` |
| Pull requests | Title in Conventional Commits format (it becomes the commit on `main`). Linked issue, at least 1 reviewer, CI green, squash and merge | `feat(vote): add vote endpoint`, `"Closes #12"` |
| Code style | Shared linter + formatter config in the repo | |
| Secrets | `.env` never committed. `.env.example` kept up to date | |

Dev environment setup: [docs/DEV_ENVIRONMENT.md](docs/DEV_ENVIRONMENT.md)
