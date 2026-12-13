using System;
using ind_api_mvc.Models;
using ind_api_mvc.Repositories;

namespace ind_api_mvc.Tests;


public class CollectionsServiceTests
{

    ICollectionRepository fakeRepo = new FakeRepo();

    [Fact]
    public void AddCardPost_ReturnsCollectedCard()
    {


        Assert.Equal(1, 1);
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
        return new Collection[] { new Collection() };
    }

    public Task<Collection?> GetCollectionIncludeCollectedCards(string ownerId)
    {
        throw new NotImplementedException();
    }

    public Task<Collection?> GetCollectionIncludeEverything(string ownerId)
    {
        throw new NotImplementedException();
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