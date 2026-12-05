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

    public async Task<bool> AddCard(int collectionId, CollectedCard card)
    {
        var collection = await _db.Collections.FirstOrDefaultAsync(c => c.Id == collectionId);
        if (collection == null)
            return false;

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
