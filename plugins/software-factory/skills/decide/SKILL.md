---
name: decide
description: TODO — one or two sentences on what this skill does and when Claude should reach
  for it on its own. See Module 2 of the workshop website for the brief.
argument-hint: TODO
allowed-tools: TODO
---

# Decide

TODO. Build this in Module 2, "2.2 Build `/decide`".

Your job, from the brief (don't peek at the reveal until you've tried):

1. Stop if there's no `brief.md` yet — tell the user to run `/intake` first.
2. Read `brief.md` and every file already in `decisions/`, in order, so you don't re-decide
   something already settled.
3. Pick one open question from the brief — the one named by the argument, or, if there's none,
   the single question that most blocks a plan. Decide only that one.
4. Write it as a numbered ADR in `decisions/`: the decision, the reason it was made this way, and
   what it rules out.
5. Say, every time, that the ADR is read-only from here on: this skill writes it, nothing else
   does — a wrong decision gets superseded by a new ADR, never edited in place.
