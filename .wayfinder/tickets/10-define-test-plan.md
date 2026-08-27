# Define the test plan (visual, data, responsive)

Parent: map.md
Type: wayfinder:grilling
Status: open
Assignee:
Blocked-by: 01-inventory-pages-and-design-tokens.md, 05-decide-route-architecture.md

## Question

Decide how "test it properly visually and data-wise, and check responsiveness"
is met and accepted:

- Tooling: `playwright-cli` skill for screenshots/responsive runs. Breakpoints
  to check (e.g. 375, 768, 1024, 1440).
- Visual: side-by-side screenshots vs the live site per page; what counts as
  "close enough".
- Data: assertions that every category slug resolves, product counts match,
  no broken images, no remote URLs left, types compile.
- Per-page acceptance checklist and where results are recorded.

This ticket defines the plan; execution tickets for running it graduate from the
fog once the template pages exist.
