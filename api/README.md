# LifeSaver API

## 1. Install EF Core tools

The `dotnet-ef` CLI is a global tool and is not part of the project's dependencies, so it has to be installed once per machine:

```powershell
dotnet tool install --global dotnet-ef
# or, if already installed:
dotnet tool update --global dotnet-ef
```

## 2. Set the database connection string

The real connection string is not in `appsettings.json`; it lives in .NET User Secrets (stored outside the repo in `%APPDATA%\Microsoft\UserSecrets\<UserSecretsId>\secrets.json`). The `UserSecretsId` is already in `LifeSaver.API.csproj`, so only the value has to be set:

```powershell
cd LifeSaver.API
dotnet user-secrets set "ConnectionStrings:DbConnection" "Host=<host>;Database=postgres;Username=<user>;Password=<password>;SSL Mode=Require;Trust Server Certificate=true"
dotnet user-secrets list   # verify
```

Get the values from the Supabase dashboard (Project Settings → Database).

## 3. Migrations

Migrations live in `LifeSaver.Infrastructure` (data project) and are run through `LifeSaver.API` (startup project). Run from the `api` folder:

Add a migration:

```powershell
dotnet ef migrations add <MigrationName> --project LifeSaver.Infrastructure --startup-project LifeSaver.API
```

Update the database:

```powershell
dotnet ef database update --project LifeSaver.Infrastructure --startup-project LifeSaver.API
```
