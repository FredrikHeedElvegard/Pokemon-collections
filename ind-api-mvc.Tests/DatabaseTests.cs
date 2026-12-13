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
            "randomCardId1"
            );

    private readonly TcgdexCard _fakeTcgCard = new TcgdexCard(
                "randomCardId1",
                "Charizard",
                "",
                "",
                null,
                new TcgdexSet("randomSetId1", "FakeSetName"),
                null
                );


    CollectedCard GetFakeCollectedCard()
    {
        var set = new Set { ID = "randomSetId2", Name = "Test Set" };
        var card = new Card { Id = "randomCardId2", Name = "Blastoise", ImgUrl = "FakeUrl", Set = set };
        var collection = new Collection { OwnerId = "randomUserId2", UserName = "Ash" };

        return new CollectedCard
        {
            Condition = "Rough",
            Acquired = "1980",
            Card = card,
            Collection = collection
        };
    }

    [Fact]
    public async Task AddNewCollectedCard_InRepo_CreatesNewCollectionWithCard()
    {
        using var context = fixture.CreateContext();
        var repository = new Repo(context);

        await repository
        .AddCollectedCard("randomUserId1", _fakePost, _fakeTcgCard);

        var collections = await context.Collections
        .Include(c => c.CollectedCards)
        .ThenInclude(cc => cc.Card)
        .ThenInclude(c => c.Set)
        .ToListAsync();

        Assert.Equal("randomUserId1", collections[0].OwnerId);
        Assert.Equal("Charizard", collections[0].CollectedCards[0].Card.Name);
        Assert.Equal("FakeSetName", collections[0].CollectedCards[0].Card.Set.Name);
    }

    [Fact]
    public async Task GetCollection_InRepo_ReturnsCollection()
    {
        using var context = fixture.CreateContext();
        var repository = new Repo(context);
        context.CollectedCards.Add(GetFakeCollectedCard());
        await context.SaveChangesAsync();

        var collection = await repository.GetCollection("randomUserId2", "Ash");

        Assert.Equal("Ash", collection.UserName);
        Assert.Equal("randomUserId2", collection.OwnerId);
        Assert.Equal("randomCardId2", collection.CollectedCards[0].Card.Id);
        Assert.Equal("randomSetId2", collection.CollectedCards[0].Card.Set.ID);
    }
}

