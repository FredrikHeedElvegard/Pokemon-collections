using System;
using ind_api_mvc.Models;
using ind_api_mvc.Repositories;
using ind_api_mvc.Services;

namespace ind_api_mvc.Tests;


public class CollectionsServiceTests
{

    [Fact]
    public async Task GetCollection_ReturnsCollection()
    {
        ICollectionRepository fakeRepo = new FakeRepo();
        CollectionsService service = new CollectionsService(fakeRepo);

        var collection = await service.GetCollection("randomUserId3", "randomName");

        Assert.Equal("randomUserId3", collection.OwnerId);
    }
}

class FakeRepo : ICollectionRepository
{
    public Task AddCard(Card card)
    {
        throw new NotImplementedException();
    }

    public Task AddCollection(Collection collection)
    {
        throw new NotImplementedException();
    }

    public Task AddSet(Set set)
    {
        throw new NotImplementedException();
    }

    public async Task<Collection[]> GetAllCollectionsIncludeCollectedCards()
    {
        throw new NotImplementedException();
    }

    public Task<Collection?> GetCollectionIncludeCollectedCards(string ownerId)
    {
        throw new NotImplementedException();
    }

    public async Task<Collection?> GetCollectionIncludeEverything(string ownerId)
    {
        return FakeData.GetFakeCollection(ownerId);
    }

    public Task SaveChangesAsync()
    {
        throw new NotImplementedException();
    }

    public Task<Card?> TryFindCard(string cardId)
    {
        throw new NotImplementedException();
    }

    public Task<Set?> TryFindSet(string setId)
    {
        throw new NotImplementedException();
    }
}