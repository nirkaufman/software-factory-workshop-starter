---
name: review
description: TODO — one or two sentences on what this skill does and when Claude should reach
  for it on its own. See Module 3 of the workshop website for the brief.
argument-hint: TODO
allowed-tools: TODO
---

# Review

TODO. Build this in Module 3, "3.5 Build `/review`".

Your job, from the brief (don't peek at the reveal until you've tried):

1. Stop if there's no `plan.md` yet. Read it and every ADR in `decisions/` — read-only on both.
2. Look at what `/build` actually committed (`git log`, `git show`), not just what the plan
   describes.
3. Check each committed slice against what the plan says it should do.
4. Check the code against every ADR's "Consequences" specifically — that's where a build is most
   likely to quietly drift, not in the headline decision.
5. If Playwright MCP is connected, actually drive the running app through one real scenario per
   externally-visible change. If it isn't connected, say so and skip that check rather than
   faking it.
6. Write `review.md`: against the plan, against the decisions, the behaviour check, and a verdict.
