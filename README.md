# Goal Tracker

**Measure progress. Drive improvement.**

Goal Tracker is a Blazor web app that helps people turn their goals into a plan.
You create personal goals, break each one into tasks with a priority and a due
date, tick tasks off as you finish them, and see your progress on a dashboard.

Built by **CSE 325 Team 07** at BYU-Idaho.

## Features

- **Accounts:** sign up and log in with ASP.NET Core Identity. The sign-up form
  checks if a username is taken while you type. Signed-out visitors are sent to
  the login page and come back to the page they wanted after logging in.
- **Goals:** create, edit and delete goals with a description and a target
  date. My Goals shows each goal's progress.
- **Task Operations** (on each goal's Tasks page):
  - Add tasks with a title, description, due date and priority (High, Medium, Low).
  - Mark a task complete or not complete with one click.
  - Edit or delete a task in place, with a confirmation before deleting.
  - Filter by All, Active, Completed or Overdue, and sort by priority or due date.
  - A progress bar shows "X of Y tasks complete", and overdue tasks are flagged.
- **Dashboard:** goal counts, pending, completed and overdue tasks, and cards for
  your goals.
- **Accessible and responsive:** built to WCAG 2.2 AA (labels, focus
  management, contrast, screen reader announcements), works from 360 px phones
  to desktops, and tables turn into cards on small screens.

## Tech stack

- .NET 10 and Blazor Web App (static server rendering, with interactive server
  rendering on the Tasks page)
- Entity Framework Core 10 with SQL Server
- ASP.NET Core Identity for accounts and login
- Bootstrap 5 (only the rules we use) plus our own `wwwroot/app.css`
- Docker for deployment (`Dockerfile`)

## Getting started

### 1. Install the tools

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- The Entity Framework Core CLI tool:

  ```bash
  dotnet tool install --global dotnet-ef
  ```

- A SQL Server database (see step 3 for Windows and Mac options)

### 2. Clone the repository

```bash
git clone https://github.com/AmericoKutomi/cse325-team-07.git
```

```bash
cd cse325-team-07
```

### 3. Set up your database connection

The connection string is **not stored in this repo**, so passwords never end up
on GitHub. Each person saves their own with .NET user secrets, which are stored
only on their own computer.

**Windows (SQL Server LocalDB, included with Visual Studio):**

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=(localdb)\mssqllocaldb;Database=Team07Db;Trusted_Connection=True;MultipleActiveResultSets=true"
```

**Mac or Linux (SQL Server in Docker):**

LocalDB only runs on Windows, so on a Mac we run SQL Server in
[Docker Desktop](https://www.docker.com/products/docker-desktop/).

1. Open Docker Desktop. On an Apple Silicon Mac (M1 or newer), go to
   **Settings > General** and turn on **Use Rosetta for x86_64/amd64 emulation
   on Apple Silicon**.
2. Start SQL Server. Pick your own strong password. Use single quotes, because
   zsh treats `!` inside double quotes as a special character:

   ```bash
   docker run -d --platform linux/amd64 --name sqlserver \
     -e 'ACCEPT_EULA=Y' -e 'MSSQL_SA_PASSWORD=YourStrong!Passw0rd' \
     -p 1433:1433 mcr.microsoft.com/mssql/server:2022-latest
   ```

   The image is large. If the download fails partway, run
   `docker pull --platform linux/amd64 mcr.microsoft.com/mssql/server:2022-latest`
   until it finishes, then run the command above again.

3. Save the connection string, using the same password:

   ```bash
   dotnet user-secrets set 'ConnectionStrings:DefaultConnection' 'Server=localhost,1433;Database=Team07Db;User Id=sa;Password=YourStrong!Passw0rd;TrustServerCertificate=True'
   ```

After restarting your computer, start the database again with
`docker start sqlserver`.

### 4. Build, then create the database tables

On a fresh clone, build first so `dotnet ef` can find the compiled project:

```bash
dotnet build
```

```bash
dotnet ef database update
```

This runs our Entity Framework migrations and creates the tables for users,
goals and tasks. The app also applies any pending migrations when it starts.

### 5. Run the app

```bash
dotnet run
```

Open **http://localhost:5023** in your browser (the `http` profile in
`Properties/launchSettings.json`) and sign up to get started.

## Deployment

- The app is published with the `Dockerfile` (Release build, listening on
  port 10000).
- **The connection string is never committed.** In production it comes from
  the environment variable `ConnectionStrings__DefaultConnection` (the double
  underscore is how .NET reads `ConnectionStrings:DefaultConnection` from the
  environment). Set it in your hosting provider's settings.
- Migrations run automatically at startup, so a new database gets its tables on
  the first start.
- Every response sends security headers: `Content-Security-Policy`,
  `X-Content-Type-Options`, `Referrer-Policy` and `X-Frame-Options`.
- HTML responses are compressed with Brotli or Gzip, and static files are
  pre-compressed and fingerprinted at publish time.

## Project structure

| Folder | What's in it |
| --- | --- |
| `Components/Layout` | Main and auth layouts, sidebar menu, footer |
| `Components/Pages` | Dashboard, Goals CRUD, Tasks, Account and error pages |
| `Components/Shared` | Breadcrumbs and priority badge |
| `Data` | `AppDbContext` and the Identity claims factory |
| `Models` | `ApplicationUser`, `Goal`, `TaskItem` |
| `Migrations` | EF Core migrations |
| `wwwroot` | `app.css`, Bootstrap subset, `js/site.js`, icons |
| `tools` | `purge-bootstrap.py`, which rebuilds the Bootstrap subset |
| `docs` | Quality report, screenshots, PR description, demo script |

If you use a new Bootstrap class in a page, run `python3 tools/purge-bootstrap.py`
so the subset includes it.

## Team workflow

- Each Trello card is worked on in its own branch, for example
  `feature/task-operations`.
- Changes reach `main` through a pull request, so a teammate can review them
  first.
- When the database models change, add a migration with
  `dotnet ef migrations add <Name>` and commit the files in the `Migrations`
  folder.

## Project links

- **Trello board:** https://trello.com/b/aVVEA8SR/cse325-team-07-project
- **GitHub repository:** https://github.com/AmericoKutomi/cse325-team-07
- **Quality report:** [docs/quality-report.md](docs/quality-report.md)

## Team members and contributions

| Member | Contributions |
| --- | --- |
| **Americo Sadao Kutomi** | Repository and Trello setup, database design, authentication and authorization flow, Goals CRUD, Tasks foundation, logout fix, Dockerfile |
| **Nsikak Ime Okon** | Blazor project setup, Register and Login pages with the live username check, auth and UI completion |
| **Prosper Chibuzor Opara** | README setup guide, Register/Login bug fixes and the user profile migration, Task Operations, final polish (accessibility, performance, validation, branding, navigation) and documentation |
