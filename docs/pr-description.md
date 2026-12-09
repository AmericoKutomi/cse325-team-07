# Final polish: accessibility, performance, Task Operations, branding, and docs

Branch: `feature/final-polish` → `main`

This PR finishes the Goal Tracker for the final submission. It makes the Tasks
page fully work, raises accessibility (the Tasks page scored 77 in Lighthouse),
cuts the CSS download by about 85%, adds security headers, unifies the
branding, and documents setup, deployment and quality results.

No database schema changes. All goal and task queries are still scoped to the
signed-in user, `[Authorize]` and antiforgery are unchanged, and the connection
string still comes from user secrets or the
`ConnectionStrings__DefaultConnection` environment variable.

## Results

Lighthouse, mobile, Before (`main` at `d809ed0`) → After (`462d4bb`). Scores
are Performance / Accessibility / Best Practices / SEO.

| Page | Before | After |
| --- | --- | --- |
| `/account/login` | 78 / 94 / 100 / 90 | **100 / 100 / 100 / 100** |
| `/` (dashboard) | 73 / 95 / 100 / 90 | **100 / 100 / 100 / 100** |
| `/goals` | 87 / 93 / 100 / 90 | **100 / 100 / 100 / 100** |
| `/goals/{id}/tasks` | 87 / 77 / 100 / 90 | **99 / 100 / 100 / 100** |

All four pages meet the targets: Accessibility 100, Best Practices 100,
SEO ≥ 95, Performance ≥ 90. (The After `/goals` run had one goal in the list;
the Before run was empty.) Full method and details are in
`docs/quality-report.md`.

## 1. Functionality: Task Operations

- **Fixed:** Edit, Delete, Confirm and Cancel on the Tasks page did nothing,
  because the page was static. It now uses interactive server rendering.
- Mark a task complete or not complete with one checkbox click.
- Filter by All / Active / Completed / Overdue (with counts), and sort by
  priority or due date.
- Progress card ("X of Y tasks complete") and overdue badges.
- Inline edit form and an inline "Delete this task?" confirmation.
- Every task action re-checks that the task belongs to the signed-in user.
- Signed-out visitors are redirected to login and then returned to the page
  they wanted (only local URLs are accepted).

## 2. Performance

- Removed the render-blocking Google Fonts `@import`; one system font stack.
- Five stylesheets became two. Bootstrap is cut to the rules we use
  (232,803 B → 29,989 B) by `tools/purge-bootstrap.py`.
- Brotli/Gzip response compression for HTML (pages are now about 3–6 KB over
  the wire). Debug static assets are now really compressed too.
- Dashboard and My Goals load progress in one grouped query instead of one per
  goal, with `AsNoTracking` and projections.

## 3. Validation

- One `<h1>` per page, `lang="en"`, no duplicate ids, no inline styles.
- Removed Blazor scoped-CSS `b-xxxx` attributes (invalid HTML) by moving that
  CSS into `app.css`; removed the unused import map.
- CSS cleaned up for the W3C validator (no nesting, no `:has()`).
- Security headers on every response: `Content-Security-Policy` (same-origin
  only), `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`,
  `X-Frame-Options: SAMEORIGIN`. Blazor still connects; no CSP violations.
- SEO: meta description, `theme-color`, `robots.txt`, page titles in the form
  "Page – Goal Tracker".

## 4. Accessibility (WCAG 2.2 AA)

- Every form field has a label; required fields, error messages and validation
  summaries are announced.
- Tasks page: labelled checkboxes and buttons that name the task, `aria-pressed`
  filters, table caption and header scopes, and a live status message for
  every change. Focus moves to a sensible place after each action.
- Skip link, landmarks, a real button for the mobile menu (Escape closes it),
  native `<progress>` bars, 24 px minimum targets.
- All text colors meet 4.5:1 contrast (table in `docs/quality-report.md`).

## 5. Usability and responsive design

- No horizontal scrolling at 360, 768, 1024 and 1280 px. The My Goals and
  Tasks tables become labelled cards below 992 px.
- Clear feedback: "Goal created. Add your first task below." (creating a goal
  now opens its Tasks page), "Goal updated.", "Goal and its tasks deleted."
- Empty states with a next step, and friendly 404, Access denied and Error
  pages. Template pages (Counter, Weather) removed.

## 6. Branding

- One name everywhere: **Goal Tracker**, tagline "Measure progress. Drive
  improvement." (before: "Task Manager", "cse325-team-07" and "Personal Task &
  Goal Tracker").
- Shared design tokens in `app.css` (colors, radius, shadow, type scale).
- New favicon (SVG, PNG and Apple touch icon) and a footer
  "© 2026 Goal Tracker · CSE 325 Team 07".

## 7. Navigation

- Menu: Dashboard / My Goals / New Goal with `aria-current` on the active
  link; Log in / Sign up when signed out.
- Breadcrumbs on Tasks, New goal, Edit goal and Delete goal.
- Logo links home; Log out is visible on phones.
- Header greets the user by first name (new `GivenName` claim at sign-in).

## 8. Documentation

- README: features, tech stack, Windows and Mac setup, `dotnet build` before
  `dotnet ef database update`, port 5023, deployment notes, team
  contributions and Trello link.
- `docs/quality-report.md`: Before scores, After tables to fill in, and every
  fix grouped by rubric item.
- `docs/screenshots/README.md`: the screenshots to take.
- `docs/demo-script.md`: a 3–4 minute demo script.

## Commits

| Commit | Summary |
| --- | --- |
| `3045f38` | docs: record Phase 0 baseline in quality report |
| `21bb125` | fix: make task actions interactive |
| `9260237` | fix: redirect signed-out users to login and honor returnUrl |
| `6ad018e` | chore: remove template pages and give error pages real content |
| `0f1550b` | feat: friendly empty and not-found states for goals |
| `1d3de24` | docs: add Lighthouse mobile baseline for login page |
| `9fe8ea7` | docs: record full Lighthouse Before baseline and method |
| `ddcfa3e` | feat: Task Operations on the Tasks page |
| `24a9dbd` | a11y: WCAG 2.2 AA pass across layout, forms, dashboard and goals |
| `e15706e` | perf: smaller CSS, compression, and leaner database queries |
| `e90b845` | fix: valid HTML/CSS, SEO meta tags and security headers |
| `90ef1f5` | feat: responsive tables and clear feedback after goal actions |
| `c69785f` | style: one Goal Tracker brand, shared design tokens and a favicon |
| `2a555d5` | feat: New Goal in the menu, breadcrumbs on goal pages, first-name greeting |
| `8d447b0` | docs: README, quality report by rubric item, screenshot list |
| (last) | docs: PR description and demo script |

## Testing done

- `dotnet build` (Debug) and `dotnet build -c Release --no-incremental`:
  **0 warnings, 0 errors**.
- Full click-through on a Release build in the browser: sign up (with live
  username check and return to the requested page), log in, log out, signed-out
  redirect, create goal (empty-form validation, then success), add tasks
  (including empty-title validation), complete toggle, all four filters, sort,
  edit task, cancel and confirm delete, edit goal, delete goal, dashboard
  counts, 404 page and Access denied page.
- Security: another user's goal and tasks show "doesn't exist or doesn't
  belong to your account"; `returnUrl` values like `//evil.example` are
  ignored.
- Keyboard: focus moves correctly after toggle, edit, cancel and delete; menu
  opens and closes with Escape.
- Automated in-page checks on 11 pages at 360 and 1280 px (plus 768 and
  1024 px for overflow): labels, accessible names, duplicate ids, heading
  order, contrast, target size, horizontal overflow. All pass.
- Browser console: no errors and no CSP violations (apart from expected
  reconnect messages while the server was restarted).
- Lighthouse After (mobile, Debug): see Results above.
- **Still to do by hand:** axe DevTools, W3C validators and screenshots. Results go in
  `docs/quality-report.md`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
