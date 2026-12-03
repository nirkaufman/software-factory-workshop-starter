snipshort currently shortens a URL and keeps it forever. Some links should auto-expire.

Add an optional expiry when creating a short link: a TTL in days. After it expires, visiting the short link should return 410 Gone instead of redirecting.

Nothing in this ticket says how to store the expiry or what happens to an expired link's data afterward — that's an open decision.
