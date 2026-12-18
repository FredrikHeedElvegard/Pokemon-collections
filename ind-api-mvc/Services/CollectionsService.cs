using System;
using ind_api_mvc.Dtos;
using ind_api_mvc.Models;
using ind_api_mvc.Repositories;
using Microsoft.EntityFrameworkCore;

namespace ind_api_mvc.Services;

public class CollectionsService
{
    private readonly ICollectionRepository _repo;

    public CollectionsService(ICollectionRepository repo) => _repo = repo;
    public async Task<List<CollectedCardListItemAdmin>> GetAllCollectedCards()
    {
        var collections = await _repo.GetAllCollectionsIncludeCollectedCards();
        var list = new List<CollectedCardListItemAdmin>();
        foreach (var collection in collections)
        {
            foreach (var collectedCard in collection.CollectedCards)
                list.Add(new CollectedCardListItemAdmin(collection.UserName, collectedCard.CardId, "?", collectedCard.Condition, collectedCard.Acquired));
        }
        return list;
    }



    public async Task SetCollectionPublic(string userId, bool isPublic)
    {
        var collection = await _repo.GetContext().Collections
            .FirstOrDefaultAsync(c => c.OwnerId == userId);

        if (collection is null)
            return;

        collection.IsPublic = isPublic;
        await _repo.GetContext().SaveChangesAsync();
    }

    public async Task<List<Collection>> GetAllCollectedCardsIsPublic()
    {
        var collections = await _repo
        .GetContext().Collections
        .Where(c => c.IsPublic == true)
        .ToListAsync();

        return collections;
    }

    public async Task<CollectedCard?> AddCollectedCard(string userId, CollectedCardPost post, TcgdexCard cardInfo)
    {
        var collection = await _repo.GetCollectionIncludeCollectedCards(userId);
        if (collection == null)
        {
            await _repo.AddCollection(collection = new Collection { UserName = post.UserName, OwnerId = userId });
            await _repo.SaveChangesAsync();
        }

        Card? card = await _repo.TryFindCard(cardInfo.Id);
        if (card == null)
        {
            Set? set = await _repo.TryFindSet(cardInfo.Set.Id);
            if (set == null)
            {
                set = new Set { ID = cardInfo.Set.Id, Name = cardInfo.Set.Name };
                await _repo.AddSet(set);
            }
            card = new Card { Id = cardInfo.Id, Name = cardInfo.Name, ImgUrl = cardInfo.Image, Set = set };
            await _repo.AddCard(card);
        }

        var collectedCard = new CollectedCard
        {
            Card = card,
            Collection = collection,
            Acquired = post.Acquired,
            Condition = post.Condition
        };

        collection.CollectedCards.Add(collectedCard);

        await _repo.SaveChangesAsync();
        return collectedCard;
    }

    public async Task<Collection> GetCollection(string userId, string userName)
    {
        var collection = await _repo.GetCollectionIncludeEverything(userId);

        if (collection == null)
        {
            await _repo.AddCollection(collection = new Collection { UserName = userName, OwnerId = userId });
            await _repo.SaveChangesAsync();
        }

        return collection;
    }

    public async Task<Collection?> GetCollection(string userName)
    {
        return await _repo.GetContext().Collections
            .Include(c => c.CollectedCards)
                .ThenInclude(cc => cc.Card)
            .FirstOrDefaultAsync(c => c.UserName == userName && c.IsPublic);
    }
}
