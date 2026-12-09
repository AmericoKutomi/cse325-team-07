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

> The automated Lighthouse CLI run was not available in the polish session, so
> the Before scores still need to be filled in by hand from Chrome DevTools
> against the `d809ed0` build. The After scores are filled in during Phase 10.

### Before (mobile)

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/account/login` | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| `/` (dashboard) | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| `/goals` | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| `/goals/{id}/tasks` | _TBD_ | _TBD_ | _TBD_ | _TBD_ |

### Before (desktop)

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/account/login` | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| `/` (dashboard) | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| `/goals` | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| `/goals/{id}/tasks` | _TBD_ | _TBD_ | _TBD_ | _TBD_ |

### After (mobile)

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
