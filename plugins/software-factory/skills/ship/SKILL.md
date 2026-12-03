---
name: ship
description: TODO — one or two sentences on what this skill does and when Claude should reach
  for it on its own. See Module 4 of the workshop website for the brief.
argument-hint: TODO
allowed-tools: TODO
---

# Ship

TODO. Build this in Module 4, "4.1 Build `/ship`".

Your job, from the brief (don't peek at the reveal until you've tried):

1. Stop if there's no `review.md` yet, or if its verdict doesn't say the work is ready to ship.
2. Stop if the working tree isn't clean — that's `/build`'s job to fix, not `/ship`'s.
3. Read `.factory/config.json` and `brief.md` for the repo and issue number — read-only, same as
   every other skill here.
4. Find a real deploy step — a `package.json` `scripts.deploy`, or push to the project's git
   remote if there's no separate hosting target. Don't invent one if neither exists: say so and
   stop.
5. Once the deploy step succeeds, comment on the real GitHub issue summarizing what shipped, then
   close it.
6. Say, every time: this skill is thin on purpose — it doesn't decide anything `/review` hasn't
   already decided.
