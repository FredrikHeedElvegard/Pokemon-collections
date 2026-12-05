using System;
using ind_api_mvc.Controllers.Dtos;
using ind_api_mvc.Models;

namespace ind_api_mvc.Controllers.Data;

public class Repo
{
    public List<CollectedCard> cards { get; set; } = new();

    public void Add(CollectedCard card)
    {
        cards.Add(card);
        for (int i = 0; i < cards.Count; i++)
        {
            cards[i].Id = i;
        }
    }

    public void RemoveAt(int id)
    {
        cards.RemoveAt(id);

        for (int i = 0; i < cards.Count; i++)
        {
            cards[i].Id = i;
        }
    }

    public CollectedCard UpdateCard(int id, PatchValues patchValues)
    {
        var cardToUpdate = cards[id];

        var staticValues = cardToUpdate.StaticValues;

        cards[id] = new CollectedCard(staticValues, patchValues);
        for (int i = 0; i < cards.Count; i++)
        {
            cards[i].Id = i;
        }

        return cards[id];
    }

}
