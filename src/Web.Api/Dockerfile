# Development: `dotnet watch` rebuilds and restarts the API on every save. Full restarts, not in-memory hot reload,
# because routes and services are registered at startup and would be missed. The repo is mounted at /repo by docker-compose.yml.
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS dev
ARG UID=1000
ENV HOME=/home/dev \
    PATH="/home/dev/.dotnet/tools:${PATH}" \
    UseArtifactsOutput=true \
    ArtifactsPath=/home/dev/artifacts
# Build output stays in the container, so it never mixes with the host's bin/obj.
RUN mkdir -p /home/dev/artifacts /home/dev/.nuget && chown -R ${UID} /home/dev
USER ${UID}
RUN dotnet tool install --global dotnet-ef --version "10.*"
WORKDIR /repo
CMD ["dotnet", "watch", "run", "--project", "src/Web.Api", "--no-launch-profile", "--non-interactive", "--no-hot-reload"]

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /repo
COPY Directory.Packages.props Directory.Build.props ./
COPY src/Web.Api/Web.Api.csproj src/Web.Api/
COPY src/Infrastructure/Infrastructure.csproj src/Infrastructure/
COPY src/Application/Application.csproj src/Application/
COPY src/Domain/Domain.csproj src/Domain/
COPY src/SharedKernel/SharedKernel.csproj src/SharedKernel/
RUN dotnet restore src/Web.Api/Web.Api.csproj
COPY .editorconfig ./
COPY src src
RUN dotnet publish src/Web.Api/Web.Api.csproj -c Release -o /app/publish --no-restore /p:UseAppHost=false

# Production image.
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
USER $APP_UID
EXPOSE 8080
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "Web.Api.dll"]
