# Personal Task & Goal Tracker

A Blazor web application that helps people turn their goals into a plan. Users create personal goals, break them into tasks with priorities and due dates, mark tasks as completed, and track their progress toward each goal.

Built by **CSE 325 Team 07** at BYU-Idaho.

## Features

- Create an account and log in securely
- Create, edit, and delete personal goals with descriptions and target dates
- Break each goal into tasks with a priority (Low, Medium, High) and a due date
- Mark tasks as completed and see each goal's progress
- View a dashboard of active goals, pending tasks, and completed tasks

## Built With

- .NET 10 and Blazor (interactive server rendering)
- Entity Framework Core with SQL Server
- ASP.NET Core Identity for accounts and login

## Getting Started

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
cd cse325-team-07
```

### 3. Set up your database connection

The connection string is **not stored in this repo**, so passwords never end up on GitHub. Each team member saves their own with .NET user secrets, which are stored only on your computer.

**Windows (SQL Server LocalDB, included with Visual Studio):**

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=(localdb)\mssqllocaldb;Database=Team07Db;Trusted_Connection=True;MultipleActiveResultSets=true"
```

**Mac or Linux (SQL Server in Docker):**

LocalDB only runs on Windows, so on a Mac we run SQL Server in [Docker Desktop](https://www.docker.com/products/docker-desktop/).

1. Open Docker Desktop. On an Apple Silicon Mac (M1 or newer), go to **Settings > General** and turn on **Use Rosetta for x86_64/amd64 emulation on Apple Silicon**.
2. Start SQL Server. Use single quotes, because zsh treats `!` inside double quotes as a special character:

   ```bash
   docker run -d --platform linux/amd64 --name sqlserver \
     -e 'ACCEPT_EULA=Y' -e 'MSSQL_SA_PASSWORD=YourStrong!Passw0rd' \
     -p 1433:1433 mcr.microsoft.com/mssql/server:2022-latest
   ```

   The image is large, so if the download fails partway, run `docker pull --platform linux/amd64 mcr.microsoft.com/mssql/server:2022-latest` until it finishes, then run the command above again.

3. Save the connection string, using the same password:

   ```bash
   dotnet user-secrets set 'ConnectionStrings:DefaultConnection' 'Server=localhost,1433;Database=Team07Db;User Id=sa;Password=YourStrong!Passw0rd;TrustServerCertificate=True'
   ```

After restarting your computer, start the database again with `docker start sqlserver`.

### 4. Create the database tables

```bash
dotnet ef database update
```

This runs our Entity Framework migrations and creates the tables for users, goals, and tasks. The app also applies any pending migrations at startup to the database selected by your own `DefaultConnection` setting.

### 5. Run the app

```bash
dotnet run
```

Open **http://localhost:5024** in your browser and register an account to get started.

## Team Workflow

- Each Trello card is worked on in its own branch, for example `feature/task-operations`.
- Changes reach `main` through a pull request, so a teammate can review them first.
- When the database models change, add a migration with `dotnet ef migrations add <Name>` and commit the files in the `Migrations` folder.

## Project Links

- **Trello board:** https://trello.com/b/aVVEA8SR/cse325-team-07-project
- **GitHub repository:** https://github.com/AmericoKutomi/cse325-team-07

## Team Members

- Americo Sadao Kutomi
- Nsikak Ime Okon
- Prosper Chibuzor Opara
