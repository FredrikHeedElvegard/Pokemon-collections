using ind_api_mvc.Controllers.Data;

namespace ind_api_mvc.Tests;

[CollectionDefinition("Database")]
public class DatabaseCollection : ICollectionFixture<DatabaseFixture> { }

[Collection("Database")]
public class RepoTests(DatabaseFixture fixture)
{
    [Fact]
    public async Task WriteTest()
    {
        using var context = fixture.CreateContext();
        var repository = new Repo(context);



        Assert.Equal(1, 1);
    }
}

