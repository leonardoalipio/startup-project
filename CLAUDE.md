# Startup Project

.NET 10 Clean Architecture API (`src/`, `tests/`) with a React + Vite client (`client/`). Overview and folder structure: `README.md`.

## Commands

```bash
docker compose up --build                       # full dev environment, reloads on save
dotnet build StartupProject.slnx                # analyzer warnings fail the build
dotnet test tests/Application.UnitTests         # fast; tests/IntegrationTests needs Docker
docker compose exec api dotnet ef migrations add <Name> -p src/Infrastructure -s src/Web.Api -o Database/Migrations
cd client && npm run lint && npm run build      # build is also the type-check
cd client && npm run api                        # regenerate API types from the running API (API_URL to override)
```

If only a newer .NET runtime is installed, prefix `dotnet test` with `DOTNET_ROLL_FORWARD=Major`.

## API conventions

- Dependencies point inward: `Web.Api` → `Infrastructure` → `Application` → `Domain` → `SharedKernel`. `tests/ArchitectureTests` enforces it.
- One folder per use case: `Application/<Module>/<UseCase>/` with the command or query, its `internal sealed` handler and, for input, a FluentValidation validator. Handlers and validators are registered by scanning.
- Handlers return `Result` / `Result<T>` with errors from `<Entity>Errors`; expected failures do not throw.
- One class per endpoint in `Web.Api/Endpoints/<Module>/`, implementing `IEndpoint` (found by scanning). End with `result.Match(..., CustomResults.Problem)`, `.Produces<T>()` (the client's types come from it) and `.RequireAuthorization()`.
- Handlers check ownership with `IUserContext`. `PermissionAuthorizationHandler` still grants every permission to any signed-in user: implement `PermissionProvider` before relying on `HasPermission`.
- Package versions live in `Directory.Packages.props`.

## Client conventions

- Screens use only the semantic tokens of `client/src/index.css` (`bg-surface`, `text-muted`, `rounded-card`...) and the components in `components/ui.tsx`, so they work in any design.
- Server state goes through hooks in `api/queries.ts`; types come from `api/schema.d.ts` (generated). Commit it with `openapi.json` after changing the API contract.
- A new screen needs a route in `routes.tsx` and an entry in `layout/navigation.ts`.
- Interface text is in Portuguese; code and comments are in English.
