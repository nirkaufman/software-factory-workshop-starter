---
name: build
description: TODO — one or two sentences on what this skill does and when Claude should reach
  for it on its own. See Module 3 of the workshop website for the brief.
argument-hint: TODO
allowed-tools: TODO
---

# Build

TODO. Build this in Module 3, "3.2 Build `/build`, part 1" and "3.3 part 2 — the independent
slice".

Your job, from the brief (don't peek at the reveal until you've tried):

1. Stop if there's no `plan.md` yet. Read it and every ADR in `decisions/` — read-only on both.
2. With no argument: execute the plan's slices in order, one commit per slice, running tests
   after each and stopping if one fails. Skip slices already committed.
3. With a slice number: treat that one as the independent slice. Build it in its own git
   worktree, re-fetch the real GitHub issue first to confirm it still fits, commit it there, then
   merge the worktree back and remove it.
4. Once the isolated slice is merged, comment on the real GitHub issue summarizing what landed —
   the tracker should reflect real progress, not just the factory's own files.
