using System;
using ind_api_mvc.Controllers.Dtos;
using ind_api_mvc.Models;
using Microsoft.EntityFrameworkCore;

namespace ind_api_mvc.Controllers.Data;

public class Repo
{
    private readonly CollectionContext _db;
    public Repo(CollectionContext context)
    {
        _db = context;
    }

    public async Task<CollectedCard?> AddCollectedCard(CollectedCardPost post)
    {
        var collection = await _db.Collections.FindAsync(post.collectionId);
        if (collection == null)
            return null;

        Card? card = await _db.Cards.FindAsync(post.cardId);
        if (card == null)
        {
            var card = new Card { Id = post.cardId, };
            Set? set = await _db.Sets.FindAsync(post.setId);
            if (set == null)
            {
                var newSet = new Set { ID = post.setId, Name = post.setId };
                newSet.Cards
                _db.Sets.Add();
            }


        }

        collection.CollectedCards.Add(collectedCard);

        await _db.SaveChangesAsync();
        return true;
    }

    public void RemoveAt(int id)
    {
        /* cards.RemoveAt(id);

        for (int i = 0; i < cards.Count; i++)
        {
            cards[i].Id = i;
        } */
    }

    public CollectedCardResponse UpdateCard(int id, PatchValues patchValues)
    {
        /*  var cardToUpdate = cards[id];

         var staticValues = cardToUpdate.StaticValues;

         cards[id] = new CollectedCardResponse(staticValues, patchValues);
         for (int i = 0; i < cards.Count; i++)
         {
             cards[i].Id = i;
         }

         return cards[id]; */

        return null;
    }

}
