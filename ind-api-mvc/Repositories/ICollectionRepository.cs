using System;
using ind_api_mvc.Models;

namespace ind_api_mvc.Repositories;

public interface ICollectionRepository
{
    CollectionContext GetContext();
    Task<Collection[]> GetAllCollectionsIncludeCollectedCards();
    Task<Collection?> GetCollectionIncludeEverything(string ownerId);

    Task<Collection?> GetCollectionIncludeCollectedCards(string ownerId);

    Task<Card?> TryFindCard(string cardId);

    Task<Set?> TryFindSet(string setId);

    public Task AddSet(Set set);

    public Task AddCard(Card card);

    public Task AddCollection(Collection collection);

    public Task SaveChangesAsync();
}
