# Clean Architecture Template

A Clean Architecture starter for **.NET 10**. Batteries included, opinionated where it matters, and easy to extend.

## What's included in the template?

- **SharedKernel** project with common Domain-Driven Design abstractions.
- **Domain** layer with sample entities and domain events.
- **Application** layer with abstractions for:
  - CQRS (lightweight, MediatR-free command/query handlers)
  - Example use cases (Todos and Users)
  - Cross-cutting concerns (logging, validation) implemented as decorators
- **Infrastructure** layer with:
  - JWT authentication with **refresh tokens** (with token rotation)
  - Permission-based authorization
  - EF Core + PostgreSQL (snake_case naming, migrations)
  - **HybridCache** for fast, unified caching with cache invalidation
  - Serilog structured logging
- **Web.Api** layer with:
  - Minimal API endpoints
  - **Rate limiting** (configurable global + authentication policies)
  - **OpenTelemetry** tracing and metrics (ASP.NET Core, HTTP, Npgsql, runtime)
  - Global exception handling and `ProblemDetails`
  - Swagger / OpenAPI with JWT support
- **Seq** for searching and analyzing structured logs
  - Seq is available at http://localhost:8081 by default
- **Testing** projects
  - Architecture testing (`ArchitectureTests`)
  - Unit testing (`Application.UnitTests`)
  - Integration testing with **Testcontainers** (`IntegrationTests`)

## Getting started

```bash
docker compose up -d        # PostgreSQL + Seq
dotnet run --project src/Web.Api
```

Run the full test suite (the integration tests spin up a throwaway PostgreSQL container, so
Docker must be running):

```bash
dotnet test CleanArchitecture.slnx
```

To target .NET 8 or .NET 9 instead of .NET 10, see the notes in `Directory.Build.props`.

- project created by milanjovanovic 

# Clean Architecture

## `src` folder


This project follows a Clean Architecture / DDD structure in .NET 10 using C#.

The `src` folder contains the main application code, divided by responsibility and business domain.

## 1. `Domain`
This is the heart of the application and contains the business model.

Responsibilities:
- Entities and aggregates
- Domain events
- Business rules and invariants
- Domain-specific validation errors
- Core business concepts

Typical files:
- `Users/User.cs`
- `Users/RefreshToken.cs`
- `Todos/TodoItem.cs`
- `Todos/Priority.cs`
- `Todos/TodoItemCreatedDomainEvent.cs`

Pattern:
- Domain classes are usually named by the business concept
- Business validation is done here, not in controllers or API endpoints
- This layer should not depend on database or HTTP frameworks

## 2. `Application`
This layer contains use cases and orchestration logic.

Responsibilities:
- Commands and queries
- Handlers
- Validation and use-case flow
- Application abstractions
- Contracts used by infrastructure

Typical files:
- `Todos/Create/CreateTodoCommand.cs`
- `Todos/Create/CreateTodoCommandHandler.cs`
- `Users/Login/LoginCommand.cs`
- `Users/Login/LoginCommandHandler.cs`
- `Users/AccessTokensResponse.cs`

Pattern:
- Features are grouped by business area, such as `Users` and `Todos`
- Each feature usually has its own folder
- A normal pattern is:
  - `Command` or `Query`
  - `CommandHandler` or `QueryHandler`
  - optional `Response` or result model

This keeps the application organized and follows a clear feature-based structure.

## 3. `Infrastructure`
This layer contains technical implementations for external concerns.

Responsibilities:
- Database access
- Entity Framework setup
- Authentication
- Authorization
- Token creation
- File or service integrations
- Time providers

Typical files:
- `Database/ApplicationDbContext.cs`
- `Authentication/TokenProvider.cs`
- `Authentication/PasswordHasher.cs`
- `Authorization/PermissionAuthorizationHandler.cs`
- `Time/SystemDateTimeProvider.cs`

Pattern:
- Infrastructure implements interfaces declared in the application or shared layers
- It contains the technical detail used to support the business logic
- This layer depends on external libraries and frameworks

## 4. `SharedKernel`
This layer contains reusable common primitives shared by several projects.

Responsibilities:
- Base classes
- Result pattern
- Error abstractions
- Validation model
- Common interfaces

Typical files:
- `Entity.cs`
- `Result.cs`
- `Error.cs`
- `ValidationError.cs`
- `IDomainEvent.cs`

Pattern:
- Keep it generic and reusable
- Avoid placing business-specific logic here

## 5. `Web.Api`
This is the presentation and entry point of the application.

Responsibilities:
- ASP.NET Core configuration
- Dependency injection
- Endpoints
- Middleware
- Request handling
- API startup

Typical files:
- `Program.cs`
- `DependencyInjection.cs`
- `Endpoints/...`
- `Middleware/...`
- `Extensions/...`

Pattern:
- The API layer is usually thin
- It routes requests to application handlers
- It should not contain most business rules

## Overall folder structure

```text
src/
  Application/
    Abstractions/
    Todos/
    Users/
  Domain/
    Todos/
    Users/
  Infrastructure/
    Authentication/
    Authorization/
    Database/
    Time/
    Todos/
    Users/
  SharedKernel/
  Web.Api/
    Endpoints/
    Extensions/
    Infrastructure/
    Middleware/
```

## Naming and project pattern

The project follows a common Clean Architecture pattern:

- `Domain`: holds business concepts and rules
- `Application`: holds use cases and orchestration
- `Infrastructure`: holds technical implementations
- `Web.Api`: exposes the system to clients
- `SharedKernel`: holds shared abstractions used across layers

This keeps the system decoupled and easier to maintain as it grows.

---

# Test projects in `tests`

The `tests` folder contains automated tests for the application. It is organized by test type and by feature area.

## 1. `Application.UnitTests`
This project contains unit tests for application use cases.

Responsibilities:
- Validate handlers and business workflows
- Test command and query execution logic
- Verify validation and result behavior
- Use in-memory or test-specific data setup

Typical structure:
- `Todos/`
  - `CreateTodoCommandHandlerTests.cs`
  - `UpdateTodoCommandHandlerTests.cs`
  - `CompleteTodoCommandHandlerTests.cs`
- `Users/`
  - `LoginUserCommandHandlerTests.cs`
  - `RegisterUserCommandHandlerTests.cs`
  - `RefreshTokenCommandHandlerTests.cs`

Pattern:
- Tests are usually named after the class or handler under test
- Example: `CreateTodoCommandHandlerTests` tests the create use case
- This project verifies the logic of the `Application` layer

## 2. `ArchitectureTests`
This project checks architectural rules and boundaries.

Responsibilities:
- Validate that dependencies follow the expected architecture
- Enforce application-layer rules
- Catch violations such as incorrect project references

Typical structure:
- `Layers/LayerTests.cs`

Pattern:
- These are not business tests
- They protect the architecture from regression
- They ensure the system still respects Clean Architecture rules

## 3. `IntegrationTests`
This project tests how the system behaves in a more realistic setup.

Responsibilities:
- Verify full API behavior
- Test integration between application, infrastructure, and API
- Validate HTTP endpoints and data flow
- Exercise the system with real infrastructure dependencies

Typical structure:
- `Todos/TodosTests.cs`
- `Users/UsersTests.cs`
- `BaseIntegrationTest.cs`
- `IntegrationTestWebAppFactory.cs`

Pattern:
- These tests are closer to end-to-end behavior than unit tests
- They usually run against a test application factory and a configured test environment

## Test project structure

```text
tests/
  Application.UnitTests/
    Todos/
    Users/
  ArchitectureTests/
    Layers/
  IntegrationTests/
    Todos/
    Users/
```

## Why this test layout is useful

- `Application.UnitTests`: fast and focused validation of business logic
- `ArchitectureTests`: protects the clean architecture boundaries
- `IntegrationTests`: verifies the app works together through API flows

This combination gives a clear testing pyramid:
- unit tests for logic
- architecture tests for boundaries
- integration tests for overall behavior

Together, the `src` and `tests` folders reflect the Clean Architecture approach:
- business logic is kept central and isolated
- infrastructure and API are separate
- tests validate behavior at multiple levels
