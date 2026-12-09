# Quality Report – Goal Tracker

CSE 325 Team 07 · branch `feature/final-polish`

This report compares the app before and after the final polish. **Before** is
`main` at commit `d809ed0` ("Logout fixed"). **After** is the
`feature/final-polish` branch.

## Test environment

| Item | Value |
| --- | --- |
| Machine | macOS, Apple Silicon |
| .NET SDK | 10.0.102 |
| Database | SQL Server 2022 in Docker (port 1433) |
| Browser | Chrome, DevTools Lighthouse |
| Build | Before: 0 warnings, 0 errors · After: 0 warnings, 0 errors (Debug and Release) |

## Lighthouse

### Method (same for Before and After)

- Chrome DevTools → Lighthouse, Mode **Navigation**, Device **Mobile**,
  **simulated throttling**, "Clear storage" **off**.
- Debug build started with `dotnet run`, signed in as a test user for the
  logged-in pages.
- `/goals` is measured in the **empty state** (a user with no goals).

### Before (mobile, Debug, `main` at `d809ed0`)

Scores are Performance / Accessibility / Best Practices / SEO.

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/account/login` | 78 | 94 | 100 | 90 |
| `/` (dashboard) | 73 | 95 | 100 | 90 |
| `/goals` (empty) | 87 | 93 | 100 | 90 |
| `/goals/{id}/tasks` (1 goal, 1 task) | 87 | 77 | 100 | 90 |

Login metrics before: FCP 3.8 s, LCP 3.8 s, TBT 0 ms, CLS 0, Speed Index 5.1 s.

### After (mobile, Debug, same method)

Run on commit `462d4bb` with Debug `dotnet run` (port 5026), signed in,
"Clear storage" off. Each cell shows Before → After.

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/account/login` | 78 → **100** | 94 → **100** | 100 → **100** | 90 → **100** |
| `/` (dashboard) | 73 → **100** | 95 → **100** | 100 → **100** | 90 → **100** |
| `/goals` | 87 → **100** | 93 → **100** | 100 → **100** | 90 → **100** |
| `/goals/{id}/tasks` | 87 → **99** | 77 → **100** | 100 → **100** | 90 → **100** |

All targets are met on all four pages: Accessibility 100, Best Practices 100,
SEO 100 (target ≥ 95) and Performance 99–100 (target ≥ 90).

Differences from the Before method:

- **`/goals`:** the After run had one goal in the list. The Before run was the
  empty state.
- **Port:** the After run used port 5026. The port has no effect on the scores.

### After (mobile, Release, optional bonus)

Run with `dotnet run -c Release`.

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/account/login` | | | | |
| `/` (dashboard) | | | | |
| `/goals` (empty) | | | | |
| `/goals/{id}/tasks` | | | | |

**Targets:** Accessibility 100, Best Practices 100, SEO ≥ 95, Performance ≥ 90
on all four pages.

## axe DevTools

_Fill in after running axe DevTools on `feature/final-polish`._ Target: 0
violations.

| Page | Violations |
| --- | --- |
| `/account/login` | |
| `/account/register` | |
| `/` | |
| `/goals` | |
| `/goals/{id}/tasks` | |

## Page weight (measured with `curl`)

| Page | HTML before | HTML after (uncompressed → Brotli) | Stylesheets before → after |
| --- | --- | --- | --- |
| `/account/login` | 7,977 B, not compressed | 6,245 B → 3,106 B | 5 → 2 |
| `/` | 9,217 B, not compressed | 8,905 B → 3,812 B | 5 → 2 |
| `/goals` | 7,642 B, not compressed | 7,350 B → 3,441 B | 5 → 2 |
| `/goals/{id}/tasks` | 9,059 B, not compressed | 16,018 B → 6,264 B (more features) | 5 → 2 |

Bootstrap CSS: 232,803 B → 29,989 B (subset of the rules we use). The Google
Fonts `@import` (render-blocking) is gone.

---

## Fixes by rubric item

### 1. Performance

- **No render-blocking web font.** Removed the Google Fonts `@import` from
  `auth.css` (Inter and Nunito were not even loaded on most pages). One
  system font stack in `--font`.
- **Fewer, smaller stylesheets.** Five stylesheets became two:
  `css/bootstrap.subset.css` and `app.css`. `auth.css`, `dashboard.css` and the
  scoped `.razor.css` files were merged into `app.css`.
- **Unused Bootstrap CSS removed.** `tools/purge-bootstrap.py` keeps only
  Bootstrap rules whose classes appear in our code: 232,803 B → 29,989 B.
- **Compression.** Response compression (Brotli, then Gzip) for HTML. In Debug,
  static assets were labelled gzip but not actually compressed, so Debug now
  serves real Brotli files too (`CompressionEnabled=false` in Debug only).
- **Leaner database queries.** Dashboard and My Goals load progress for all
  goals in one `GroupBy` query instead of one query per goal, count overdue
  tasks in SQL, use `AsNoTracking`, and select only the columns they show.
- **Removed** the unused import map, template pages (Counter, Weather) and
  `register.js` (merged into `js/site.js`).

### 2. Validation (HTML, CSS, security)

- **One `<h1>` per page**, `lang="en"`, and no duplicate ids. Checked on 12
  pages with a local structural HTML check.
- **No invalid attributes.** Blazor scoped CSS adds `b-xxxxxxxx` attributes,
  which are not valid HTML; all layout CSS now lives in `app.css` instead.
- **No inline styles** (also needed for the Content-Security-Policy). Progress
  bars use native `<progress>` instead of `style="width: …"`.
- **Valid CSS:** flattened nested CSS in the reconnect dialog, replaced `:has()`
  and `color-scheme: light only` with plain CSS.
- **Security headers** on every response, without breaking Blazor:
  - `Content-Security-Policy`: `default-src 'self'; script-src 'self';
    style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src
    'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
  - Verified: no CSP violations in the console, and the Blazor WebSocket still
    connects.
- **Safe redirects:** `returnUrl` is only followed if it is a local path (blocks
  open redirects such as `//evil.example`).
- **SEO:** meta description, `theme-color`, `robots.txt`, and a page title on
  every page in the form "Page – Goal Tracker".

W3C validator: _fill in after running https://validator.w3.org/ and
https://jigsaw.w3.org/css-validator/ on the pages and on `app.css`._

### 3. Accessibility (WCAG 2.2 AA)

- **Forms:** every input has a `<label for>`; required fields have a visible
  mark and `aria-required`; error messages are linked with `aria-describedby`;
  validation summaries are announced (`role="alert"`).
- **Tasks page (77 before):** real buttons with names that include the task
  ("Edit task: Write report"), a labelled checkbox per task, filter buttons with
  `aria-pressed`, a table caption and `scope="col"` headers, and a
  `role="status"` message that announces every change ("'Plan demo' marked
  complete. 1 of 3 tasks done.").
- **Focus management:** after Delete, Edit, Cancel or Save, keyboard focus goes
  to the next sensible control instead of getting lost.
- **Landmarks and skip link:** `header`, `nav` (Main and Breadcrumb), `main`
  and `footer`, plus a "Skip to main content" link.
- **Mobile menu:** a real `<button>` with `aria-expanded` and `aria-controls`;
  Escape closes it and returns focus.
- **Progress bars:** native `<progress>` with accessible names.
- **Priority** is shown with text and an icon, not color alone.
- **Error UI:** the emoji "dismiss" became a labelled `<button>`.
- **Target size:** all buttons and links are at least 24 × 24 px.
- **Contrast:** every text color pair meets 4.5:1 (see the table below). White
  text on pastel goal cards was replaced with dark text.

#### Contrast-checked color pairs

| Use | Colors | Ratio |
| --- | --- | --- |
| Body text on page | `#232634` on `#f3f6fd` | 13.88:1 |
| Muted text on page | `#5d6275` on `#f3f6fd` | 5.60:1 |
| Muted text on card | `#5d6275` on `#ffffff` | 6.05:1 |
| Button text on primary | `#ffffff` on `#5b5be6` | 5.14:1 |
| Progress and dark links | `#4646c8` on `#ffffff` | 7.07:1 |
| Active menu item | `#4848c8` on `#e4e2ff` | 5.47:1 |
| High priority badge | `#991b1b` on `#fee2e2` | 6.80:1 |
| Medium priority badge | `#9a3412` on `#ffedd5` | 6.38:1 |
| Low priority badge | `#1e40af` on `#dbeafe` | 7.15:1 |
| Overdue badge | `#ffffff` on `#b42318` | 6.57:1 |
| Completed badge | `#1d6b42` on `#d6f1e2` | 5.42:1 |
| Text on yellow goal card | `#232634` on `#ffc857` | 9.76:1 |
| Text on purple goal card | `#232634` on `#b388fb` | 5.60:1 |
| Text on pink goal card | `#232634` on `#ff88e6` | 7.09:1 |
| Text on blue goal card | `#232634` on `#8aa2fd` | 6.20:1 |

### 4. Usability

- **Task Operations work.** Before, the Tasks page was static, so Edit, Delete,
  Confirm and Cancel did nothing. It now uses interactive server rendering.
- **One-click complete,** with completed tasks moved below open ones.
- **Filters** (All / Active / Completed / Overdue) with counts, and **sort** by
  priority or due date.
- **Progress card:** "X of Y tasks complete (Z%)", plus hints for no tasks,
  overdue tasks and all done.
- **Clear confirmations:** "Goal created. Add your first task below." after
  creating a goal (which now opens that goal's Tasks page), "Goal updated." and
  "Goal and its tasks deleted." on My Goals, and an inline "Delete this task?"
  confirmation.
- **Empty states** on Dashboard, My Goals and Tasks with a next step.
- **Friendly errors:** real 404, Access denied and Error pages; a missing or
  someone else's goal shows a message instead of a blank page.
- **Login returns you** to the page you asked for.
- **Responsive:** no horizontal scrolling at 360, 768, 1024 or 1280 px. Below
  992 px the My Goals and Tasks tables turn into labelled cards.
- **Dates** use one format everywhere ("Dec 31, 2026").

#### Responsive testing

| Width | `/account/login` | `/account/register` | `/` | `/goals` | `/goals/create` | `/goals/{id}/tasks` |
| --- | --- | --- | --- | --- | --- | --- |
| 360 px | OK | OK | OK | OK (cards) | OK | OK (cards) |
| 768 px | OK | OK | OK | OK (cards) | OK | OK (cards) |
| 1024 px | OK | OK | OK | OK (table) | OK | OK (table) |
| 1280 px | OK | OK | OK | OK (table) | OK | OK (table) |

### 5. Branding

- **One name everywhere:** "Goal Tracker" with the tagline "Measure progress.
  Drive improvement." Before, the app used three names ("cse325-team-07",
  "Task Manager" and "Personal Task & Goal Tracker").
- **Page titles** follow "Page – Goal Tracker".
- **Design tokens:** one set of CSS custom properties in `app.css` for brand,
  surface, status colors, radius, shadow and a heading type scale.
- **Favicon:** a target mark in the brand color (SVG, 32 px PNG fallback and a
  180 px Apple touch icon).
- **Footer** on every page: "© 2026 Goal Tracker · CSE 325 Team 07".

### 6. Navigation

- **Main menu:** Dashboard / My Goals / New Goal, with `aria-current="page"` on
  the current one. Signed-out visitors see Log in / Sign up.
- **Breadcrumbs** on Tasks, New goal, Edit goal and Delete goal.
- **Logo links home.**
- **Mobile:** the menu collapses behind a toggle button, and Log out stays
  visible in the header.
- **Greeting** uses your first name ("Hello, Prosper!").
- **Signed-out redirects** go to `/account/login?returnUrl=…`.

---

## Functional walkthrough

| Check | Before | After |
| --- | --- | --- |
| Register, log in, log out | Works | Works |
| Signed-out visit to a protected page | Redirects, but login ignores `ReturnUrl` | Redirects and returns to the page after login |
| Goals create / edit / delete | Works | Works, with confirmations |
| Create task | Works | Works |
| Task Edit / Delete / Confirm / Cancel | **Broken** (static page) | Works |
| Mark task complete | Not available | Works (checkbox) |
| Filters and sort | Not available | Works |
| `/counter`, `/weather` | Template pages still there | Removed (404 page) |
| `/account/access-denied` | 404 (empty file) | Access denied page |
| Unknown URL | Unstyled "Not Found" | Styled 404 page with links |
| Browser console | – | No errors, no CSP violations |
