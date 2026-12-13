using System;
using Microsoft.EntityFrameworkCore;
using Testcontainers.MsSql;

namespace ind_api_mvc.Tests;

public class DatabaseFixture : IAsyncLifetime
{
    private readonly MsSqlContainer _container = new MsSqlBuilder(
        "mcr.microsoft.com/mssql/server:2022-latest"
    ).Build();

    public async Task InitializeAsync()
    {
        await _container.StartAsync();
        using var context = CreateContext();
        await context.Database.MigrateAsync();
    }

    public CollectionContext CreateContext() => new(
        new DbContextOptionsBuilder<CollectionContext>()
            .UseSqlServer(_container.GetConnectionString())
            .Options);

    public Task DisposeAsync() => _container.DisposeAsync().AsTask();
}
