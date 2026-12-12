using System;
using ind_api_mvc.Controllers.Dtos;
using ind_api_mvc.Models;
using ind_api_mvc.Models.External;
using Microsoft.EntityFrameworkCore;

namespace ind_api_mvc.Controllers.Data;

public class Repo
{
    private readonly CollectionContext _db;
    public Repo(CollectionContext context)
    {
        _db = context;
    }

    public async Task<List<CollectedCardListItemAdmin>> GetAllCollectedCards()
    {
        var collections = await _db.Collections.Include(c => c.CollectedCards).ToListAsync();
        var list = new List<CollectedCardListItemAdmin>();
        foreach (var collection in collections)
        {
            foreach (var collectedCard in collection.CollectedCards)
                list.Add(new CollectedCardListItemAdmin(collection.UserName, collectedCard.CardId, "?", collectedCard.Condition, collectedCard.Acquired));
        }
        return list;
    }

    public async Task<CollectedCard?> AddCollectedCard(string userId, CollectedCardPost post, TcgdexCard cardInfo)
    {
        var collection = await _db.Collections.Include(c => c.CollectedCards).FirstOrDefaultAsync(c => c.OwnerId == userId);
        if (collection == null)
        {
            await _db.Collections.AddAsync(collection = new Collection { UserName = post.UserName, OwnerId = userId });
            await _db.SaveChangesAsync();
        }

        Card? card = await _db.Cards.FindAsync(cardInfo.Id);
        if (card == null)
        {
            Set? set = await _db.Sets.FindAsync(cardInfo.Set.Id);
            if (set == null)
            {
                set = new Set { ID = cardInfo.Set.Id, Name = cardInfo.Set.Name };
                _db.Sets.Add(set);
            }
            card = new Card { Id = cardInfo.Id, Name = cardInfo.Name, ImgUrl = cardInfo.Image, Set = set };
            _db.Cards.Add(card);
        }

        var collectedCard = new CollectedCard
        {
            Card = card,
            Collection = collection,
            Acquired = post.Acquired,
            Condition = post.Condition
        };

        collection.CollectedCards.Add(collectedCard);

        await _db.SaveChangesAsync();
        return collectedCard;
    }

    public async Task<Collection> GetCollection(string userId, string userName)
    {
        var collection = await _db.Collections
        .Include(c => c.CollectedCards)
        .ThenInclude(cc => cc.Card)
        .FirstOrDefaultAsync(c => c.OwnerId == userId);

        if (collection == null)
        {
            await _db.Collections.AddAsync(collection = new Collection { UserName = userName, OwnerId = userId });
            await _db.SaveChangesAsync();
        }

        return collection;
    }

    public void RemoveAt(int id)
    {
        /* cards.RemoveAt(id);

        for (int i = 0; i < cards.Count; i++)
        {
            cards[i].Id = i;
        } */
    }

    /*    public CollectedCardResponse UpdateCard(int id, PatchValues patchValues)
       {
            var cardToUpdate = cards[id];

            var staticValues = cardToUpdate.StaticValues;

            cards[id] = new CollectedCardResponse(staticValues, patchValues);
            for (int i = 0; i < cards.Count; i++)
            {
                cards[i].Id = i;
            }

            return cards[id];

           return null;
       } */

}
