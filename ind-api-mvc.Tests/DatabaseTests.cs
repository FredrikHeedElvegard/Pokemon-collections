using System.Collections.ObjectModel;
using ind_api_mvc.Repositories;
using ind_api_mvc.Dtos;
using ind_api_mvc.Models;
using Microsoft.EntityFrameworkCore;
using ind_api_mvc.Services;

namespace ind_api_mvc.Tests;

[CollectionDefinition("Database")]
public class DatabaseCollection : ICollectionFixture<DatabaseFixture> { }

[Collection("Database")]
public class DatabaseTests(DatabaseFixture fixture)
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
        var service = new CollectionsService(new Repo(context));
        string ownerIdTest = "randomUserId1";

        await service
        .AddCollectedCard(ownerIdTest, _fakePost, _fakeTcgCard);

        var collections = await context.Collections
        .Include(c => c.CollectedCards)
        .ThenInclude(cc => cc.Card)
        .ThenInclude(c => c.Set)
        .ToListAsync();

        var collection = collections.FirstOrDefault(c => c.OwnerId == ownerIdTest)!;

        Assert.Equal(ownerIdTest, collection.OwnerId);
        Assert.Equal("Charizard", collection.CollectedCards[0].Card.Name);
        Assert.Equal("FakeSetName", collection.CollectedCards[0].Card.Set.Name);
    }

    [Fact]
    public async Task GetCollection_InRepo_ReturnsCollection()
    {
        using var context = fixture.CreateContext();
        var service = new CollectionsService(new Repo(context));
        context.CollectedCards.Add(GetFakeCollectedCard());
        await context.SaveChangesAsync();

        var collection = await service.GetCollection("randomUserId2", "Ash");

        Assert.Equal("Ash", collection.UserName);
        Assert.Equal("randomUserId2", collection.OwnerId);
        Assert.Equal("randomCardId2", collection.CollectedCards[0].Card.Id);
        Assert.Equal("randomSetId2", collection.CollectedCards[0].Card.Set.ID);
    }
}

