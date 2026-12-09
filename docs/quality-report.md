# Quality Report – Goal Tracker

Personal Task & Goal Tracker · CSE 325 Team 07

This report records the quality checks we ran before and after the final polish
(branch `feature/final-polish`). "Before" is the state of `main` at commit
`d809ed0` ("Logout fixed").

## Test environment

| Item | Value |
| --- | --- |
| Machine | macOS, Apple Silicon |
| .NET SDK | 10.0.102 |
| Database | SQL Server in Docker (`sqlserver` container, port 1433) |
| App URL | `http://localhost:5024` (`dotnet run --urls http://localhost:5024`) |
| Build (Before) | `dotnet build`: 0 warnings, 0 errors |

## Lighthouse scores

Run in Chrome DevTools → Lighthouse, categories Performance, Accessibility,
Best Practices, SEO. Logged-in pages are tested while signed in.

### How we measure

- **Tool:** Chrome DevTools → Lighthouse, Mode **Navigation**, Device
  **Mobile**, **simulated throttling**, "Clear storage" **off**, signed in as a
  test user for the logged-in pages.
- **Before:** Debug build started with `dotnet run` on `main` at commit
  `d809ed0`.
- **After (required):** measured **exactly the same way** (same settings,
  Debug `dotnet run`) on `feature/final-polish`, so Before and After are a fair
  comparison. `/goals` must be measured in the **empty state** (a user with no
  goals), like the Before run; a second run with goals present is optional.
- **After (bonus):** a second run against a **Release** build
  (`dotnet run -c Release`), which is closer to production.

### Before (mobile, Debug)

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/account/login` | 78 | 94 | 100 | 90 |
| `/` (dashboard) | 73 | 95 | 100 | 90 |
| `/goals` (empty list) | 87 | 93 | 100 | 90 |
| `/goals/2/tasks` (1 goal, 1 task) | 87 | 77 | 100 | 90 |

Metrics for `/account/login`:

| FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | --- | --- | --- |
| 3.8 s | 3.8 s | 0 ms | 0 | 5.1 s |

Top Lighthouse opportunities on `/account/login`:

| Audit | Estimated savings | Source |
| --- | --- | --- |
| Eliminate render-blocking requests | ~3,000 ms | Google Fonts `@import` in `auth.css`, five stylesheets in `<head>` |
| Reduce unused CSS | 219 KiB | Full `bootstrap.min.css` |
| Reduce unused JavaScript | 141 KiB | `blazor.web.js` |
| Minify CSS | 5 KiB | Our own CSS files |
| Minify JavaScript | 60 KiB | `blazor.web.js` (Debug build) |

Other observations from the Before runs:

- The header brand says "Task Manager" on the dashboard, goals and tasks
  pages but "Goal Tracker" on the login page (inconsistent branding).
- The Tasks page has the worst accessibility score (77), so it is the top
  priority for the accessibility phase.

### Planned response to the baseline

- **Targets:** on all four pages (mobile): Accessibility 100, Best Practices
  100, SEO ≥ 95, Performance ≥ 90.
- **Accessibility (Phase 3):** find and fix every failing Lighthouse
  accessibility audit on these pages to reach 100, Tasks page first.
- **Performance (Phase 4), in this order:**
  1. Render-blocking requests first: font and CSS loading (self-host or
     preconnect fonts, `font-display: swap`, no blocking `@import`).
  2. Reduce unused Bootstrap CSS without breaking layouts.
  3. Enable response compression (Brotli and Gzip) for HTML responses.

### After (mobile, Debug, same method as Before)

_To be filled in after Phase 10._

### After (mobile, Release, bonus)

_To be filled in after Phase 10._

### After (desktop)

_To be filled in after Phase 10._

## Baseline measurements (Before)

Measured with `curl` against the Debug build.

| Page | HTML size | Compressed? | Stylesheets | Scripts | `<title>` | Meta description |
| --- | --- | --- | --- | --- | --- | --- |
| `/account/login` | 7,977 B | No | 5 | 3 | `Login` | Missing |
| `/` | 9,217 B | No | 5 | 3 | `Dashboard` | Missing |
| `/goals` | 7,642 B | No | 5 | 3 | `My Goals` | Missing |
| `/goals/{id}/tasks` | 9,059 B | No | 5 | 3 | `Tasks` | Missing |

Stylesheet sizes (uncompressed source): `bootstrap.min.css` 232,803 B,
`auth.css` 9,636 B, `dashboard.css` 9,145 B, `app.css` 2,841 B.

Security headers on `/account/login`: no `X-Content-Type-Options`,
`Referrer-Policy` or `Content-Security-Policy`.

## Baseline functional walkthrough (Before)

| Check | Result |
| --- | --- |
| Register a new user | Works, redirects to `/` |
| Log in / log out | Works |
| Logged-out `/`, `/goals`, `/goals/1/tasks` | Server redirects to `/Account/Login?ReturnUrl=…`, but the login page ignores `ReturnUrl` and always goes to `/` |
| Goals create / edit / delete | Works |
| Create task | Works (static form post) |
| Task Edit / Delete / Confirm / Cancel buttons | **Broken**: the page is static SSR, so `@onclick` handlers never run |
| `/counter`, `/weather` | Template pages still reachable (200) |
| `/account/access-denied` | 404: `AccessDenied.razor` is an empty file with no route |
| Unknown URL | Unstyled "Not Found" page with an `<h3>` and no page title |

## Known issues at baseline

1. Task actions not interactive (see above).
2. Login ignores `returnUrl`; `<NotAuthorized>` prints a dead-end message.
3. Template leftovers: Counter, Weather and the Weather nav link.
4. Three different brand names: "cse325-team-07", "Task Manager", "Personal Task & Goal Tracker".
5. Accessibility: labels without `for` on Goals and Tasks forms; white text on
   pastel goal cards; progress bar `div` with `aria-label` but no role; emoji
   dismiss control in the error UI; checkbox-hack nav toggle; page titles
   without the app name.
6. No one-click task completion, progress bar or overdue cue on the Tasks page.
7. Fonts: `Inter` and `Nunito` are referenced in CSS but never loaded;
   `app.css` sets a third font stack.
8. No meta description, no response compression for HTML, no security headers.
9. No deployment or production documentation.

## axe DevTools

| Page | Before | After |
| --- | --- | --- |
| `/account/login` | _TBD_ | |
| `/account/register` | _TBD_ | |
| `/` | _TBD_ | |
| `/goals` | _TBD_ | |
| `/goals/{id}/tasks` | _TBD_ | |

## W3C validation

_To be filled in during Phase 5._

## Contrast-checked color pairs

_To be filled in during Phase 3._

## Responsive testing (360 / 768 / 1280)

_To be filled in during Phase 6._

## Performance changes and reasoning

_To be filled in during Phase 4._
