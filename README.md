# Startup Project

.NET 10 API (Clean Architecture) with a React client.

## Run

```bash
docker compose up --build
```

| What | Where |
|---|---|
| Web | http://localhost:3000 |
| API (Swagger) | http://localhost:5000/swagger |
| PostgreSQL | `localhost:5432`, `postgres` / `postgres` |

Every save reloads: Vite updates the page in place, and `dotnet watch` rebuilds and restarts the API in a few seconds. Migrations run on startup. If a port is taken, set `WEB_PORT`, `API_PORT` or `DB_PORT` in a `.env` file.

## Structure

```text
src/
  SharedKernel/    Result, Error, Entity, domain events
  Domain/          entities and business rules
  Application/     use cases: one folder per command or query
  Infrastructure/  EF Core, PostgreSQL, authentication
  Web.Api/         endpoints and startup
tests/             unit, architecture and integration tests
client/src/
  api/             typed client generated from the OpenAPI contract
  components/      shared UI, built on design tokens
  design/          design systems: tokens (theme.css) and layouts
  features/        one folder per feature
```

`Todos` is a complete example, from the database to the screen.

## Designs

Each folder in `client/src/design` is a design system. With more than one, a switcher appears in the corner of the page. To settle on one, delete the other folders; to create one, copy a folder and change its `id`, `theme.css` and layouts.

| Folder | Layout | Good for |
|---|---|---|
| `sidebar` | dark side menu, soft cards | internal systems, back office |
| `editorial` | top menu, narrow column, serif titles | portals, content, public products |
| `console` | dark, dense, icon rail | monitoring, data, technical tools |

## Tests

```bash
dotnet test StartupProject.slnx    # needs the .NET 10 runtime, and Docker for the integration tests
cd client && npm run lint && npm run build
```

## Production

Both Dockerfiles build a production image by default. Configure the API with `ConnectionStrings__Database`, `Jwt__Secret` (32+ characters), `Jwt__Issuer`, `Jwt__Audience` and `Jwt__ExpirationInMinutes`, and set `ASPNETCORE_FORWARDEDHEADERS_ENABLED=true` when it is reachable only through the web proxy, so rate limits see each client's address. Migrations run automatically only in Development. The web image forwards `/api` to `API_URL`.
