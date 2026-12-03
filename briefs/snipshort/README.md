# Fallback ticket: snipshort — link expiry

For anyone who arrives without an idea of their own. Your idea is **snipshort**, a small link
shortener (one screen: paste a long URL, get a short one). In Module 1, 1.6, open this as a real
issue on your own scratch repo — the title and body below, as written (paste them into the
GitHub web UI, or let `gh` read the body from the file next to this one):

```
gh issue create --repo <owner/repo> --title "Add link expiry to snipshort" --body-file <path-to-this-starter>/briefs/snipshort/issue-body.md
```

## Title

Add link expiry to snipshort

## Body

snipshort currently shortens a URL and keeps it forever. Some links should auto-expire.

Add an optional expiry when creating a short link: a TTL in days. After it expires, visiting the short link should return 410 Gone instead of redirecting.

Nothing in this ticket says how to store the expiry or what happens to an expired link's data afterward — that's an open decision.

## Starting point (Module 2, 2.4)

`/plan` plans against real code, and this issue assumes a shortener that already exists. When
Module 2 asks you to give the plan real code to read, copy `starting-point/server.js` and
`starting-point/package.json` into your snipshort directory — a minimal Express app with a
create endpoint and a redirect-by-code endpoint, and no expiry logic yet.
