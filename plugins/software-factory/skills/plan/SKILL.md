---
name: plan
description: TODO — one or two sentences on what this skill does and when Claude should reach
  for it on its own. See Module 2 of the workshop website for the brief.
argument-hint: TODO
allowed-tools: TODO
---

# Plan

TODO. Build this in Module 2, "2.4 Build `/plan`".

Your job, from the brief (don't peek at the reveal until you've tried):

1. Stop if there's no `brief.md` yet.
2. Read `brief.md` and every ADR in `decisions/`, in order — this skill is read-only on both.
   Never invent a decision an ADR doesn't cover; if the plan needs one that isn't settled, stop
   and say which, rather than guessing.
3. Use Claude Code's own Plan Mode to work out the implementation against the real code: what
   files change, in what order, and which ADR each step follows.
4. Keep every step small enough to commit on its own — `/build` will commit one slice at a time.
5. Once the plan is approved through Plan Mode, write it to `plan.md`. Stop there; nothing here
   executes a single line of the plan.
