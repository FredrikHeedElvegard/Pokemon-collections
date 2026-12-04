# Friday Project - Add a Database

Continue on your Friday project and give it a SQL Server database. This is an open-ended assignment, so there are no automated tests. We will grade it by running the whole project.

## Requirements

- Everything runs with `docker compose up`, with no manual steps. The data survives `docker compose down` and `up`.
- No environment variable values in the code or the compose file, and no committed `.env`. Include a `.env.sample` instead.
  - Normally `.env.sample` only holds fake values. Since this is just a local demo, put the real values in it.
- **Frontend** (assuming you already have one from before)
  - Shows something that comes from the database and can do something that writes to the database.
  - Feel free to use AI for all layout and styling.
- **Backend** (assuming you already have an API from before)
  - A web API, a service layer, and a repository layer. Only the repository talks to the database (the `DbContext`). Proper separation is important here.
    - The API and the business logic are not the focus and there are no requirements on them, but they can't be crap (or in Ivona speak: should be in line with best practices).
  - All database calls are asynchronous.
- **Database** (SQL Server)
  - At least three tables with relations between them (any types that fit your domain).
  - At least three (non-empty, obvs) migrations. They are applied automatically on startup.
  - At least one read that uses `Include` on a navigation property and usage that touches that navigation property.
  - Seeding data is not mandatory, but it's an incredibly helpful tool during development. If you decide to seed some data (any way you prefer), leave it in the repo so I can use it too.
- **Tests**
  - At least one read test and one write test for the repository, against a real SQL Server in Testcontainers, sharing one container through a fixture.
  - At least one unit test for the service, without a real repository or database (obvs).

## Tips

Make the API wait for the database to be ready before it starts. Here's some code you can copy and adjust:

```yaml
db:
  your_stuff:
  healthcheck:
    test: /opt/mssql-tools18/bin/sqlcmd -C -S localhost -U sa -P "$$MSSQL_SA_PASSWORD" -Q "SELECT 1" || exit 1
    interval: 10s
    timeout: 5s
    retries: 10
    start_period: 20s

api:
  your_stuff:
  depends_on:
    db:
      condition: service_healthy
```

On Apple Silicon, add `platform: linux/amd64` to the SQL Server service.

## Stretch goals (completely optional)

- A second service (with or without its own database).
- A many-to-many relation with a join entity that carries data.
- A transaction around a multi-step write.
- Fluent API configuration instead of attributes.
- Pagination or filtering, built in steps with `IQueryable`.
- A stored procedure, an index, or a health check endpoint.
