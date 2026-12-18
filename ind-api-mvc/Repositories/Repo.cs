using System;
using ind_api_mvc.Dtos;
using ind_api_mvc.Models;
using Microsoft.EntityFrameworkCore;

namespace ind_api_mvc.Repositories;

public class Repo : ICollectionRepository
{
    private readonly CollectionContext _db;
    public Repo(CollectionContext context)
    {
        _db = context;
    }


    public async Task<Collection[]> GetAllCollectionsIncludeCollectedCards()
    {
        var collections = await _db.Collections.Include(c => c.CollectedCards).ToListAsync();
        return collections.ToArray();
    }

    public async Task<Collection?> GetCollectionIncludeEverything(string ownerId)
    {
        var collection = await _db.Collections
        .Include(c => c.CollectedCards)
        .ThenInclude(cc => cc.Card)
        .ThenInclude(c => c.Set)
        .FirstOrDefaultAsync(c => c.OwnerId == ownerId);

        return collection;
    }

    public async Task<Collection?> GetCollectionIncludeCollectedCards(string ownerId)
    {
        var collection = await _db.Collections
        .Include(c => c.CollectedCards)
        .FirstOrDefaultAsync(c => c.OwnerId == ownerId);

        return collection;
    }

    public async Task<Card?> TryFindCard(string cardId)
    {
        Card? card = await _db.Cards.FindAsync(cardId);
        return card;
    }

    public async Task<Set?> TryFindSet(string setId)
    {
        Set? set = await _db.Sets.FindAsync(setId);
        return set;
    }

    public async Task AddSet(Set set)
    {
        await _db.Sets.AddAsync(set);
    }

    public async Task AddCard(Card card)
    {
        await _db.Cards.AddAsync(card);
    }

    public async Task AddCollection(Collection collection)
    {
        await _db.Collections.AddAsync(collection);
    }

    public async Task SaveChangesAsync()
    {
        await _db.SaveChangesAsync();
    }

    public CollectionContext GetContext()
    {
        return _db;
    }
}
