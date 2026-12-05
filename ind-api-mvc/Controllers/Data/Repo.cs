using System;
using ind_api_mvc.Controllers.Dtos;
using ind_api_mvc.Models;

namespace ind_api_mvc.Controllers.Data;

public class Repo
{
    private readonly CollectionContext _context;
    public Repo(CollectionContext context)
    {
        _context = context;
    }

    public List<CollectedCardResponse> cards { get; set; } = new();

    public void Add(CollectedCardResponse card)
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

    public CollectedCardResponse UpdateCard(int id, PatchValues patchValues)
    {
        var cardToUpdate = cards[id];

        var staticValues = cardToUpdate.StaticValues;

        cards[id] = new CollectedCardResponse(staticValues, patchValues);
        for (int i = 0; i < cards.Count; i++)
        {
            cards[i].Id = i;
        }

        return cards[id];
    }

}
