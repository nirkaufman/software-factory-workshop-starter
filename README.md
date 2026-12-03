# software-factory-workshop · starter

Everything you need for **Professional Vibe Coding in Claude: Build your own software factory**.

The exercises live on the workshop website. This repo holds the files they refer to.

## Setup

```
git clone https://github.com/nirkaufman/software-factory-workshop-starter.git
cd software-factory-workshop-starter
cd cfp-review-queue && npm install && npm start
```

It should print `cfp-review-queue listening on http://localhost:3000`. If port 3000 is already
taken on your machine, run it on another one: `PORT=3001 npm start`.

No API keys needed. GitHub auth is via `gh auth login`, not an API key — run it and verify with
`gh auth status` before the session.

## What's inside

- `cfp-review-queue/` — a small shared seed repo. Used **only** for the Module 1 `CLAUDE.md`
  probe and the Module 2/3 whole-room reps on worktrees and subagents. It is never the thing you
  build your own software factory against — your own idea, in a blank directory, is never part of
  this starter.
- `briefs/` — a shared fallback ticket (snipshort, a small link shortener), for anyone who
  arrives without an idea of their own.
- `plugins/software-factory/` — the factory's plugin skeleton: the manifest and one stub
  `SKILL.md` per skill (`wire`, `intake`, `decide`, `plan`, `build`, `review`, `ship`), each a
  short brief with placeholders for you to fill in during the module that builds it.
