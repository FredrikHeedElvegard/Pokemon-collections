using System.Collections.ObjectModel;
using ind_api_mvc.Controllers.Data;
using ind_api_mvc.Controllers.Dtos;
using ind_api_mvc.Models;
using ind_api_mvc.Models.External;
using Microsoft.EntityFrameworkCore;

namespace ind_api_mvc.Tests;

[CollectionDefinition("Database")]
public class DatabaseCollection : ICollectionFixture<DatabaseFixture> { }

[Collection("Database")]
public class RepoTests(DatabaseFixture fixture)
{
    private readonly CollectedCardPost _fakePost = new CollectedCardPost(
            "randomUser",
            "1980",
            "rough",
            "base1-4"
            );

    private readonly TcgdexCard _fakeCard = new TcgdexCard(
                "base1-4",
                "Charizard",
                "",
                "",
                null,
                new TcgdexSet("randomSetId", "FakeSetName"),
                null
                );


    [Fact]
    public async Task AddNewCollectedCard_InRepo_CreatesNewCollectionWithCard()
    {
        using var context = fixture.CreateContext();
        var repository = new Repo(context);

        await repository
        .AddCollectedCard("randomId1", _fakePost, _fakeCard);

        var collections = await context.Collections
        .Include(c => c.CollectedCards)
        .ThenInclude(cc => cc.Card)
        .ThenInclude(c => c.Set)
        .ToListAsync();

        Assert.Equal("randomId1", collections[0].OwnerId);
        Assert.Equal("Charizard", collections[0].CollectedCards[0].Card.Name);
        Assert.Equal("FakeSetName", collections[0].CollectedCards[0].Card.Set.Name);
    }
}

