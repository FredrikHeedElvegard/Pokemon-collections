using System;
using System.Data.SqlTypes;

namespace ind_api_mvc.Controllers.Dtos;


public record CollectedCardListItemAdmin(string collectionUser, string cardName, string nameOfSet, string condition, string aquired);

public record CollectedCardListItem(string cardName, string nameOfSet, string condition, string aquired);

/* public record StaticValues(string Name, string ImgUrl);

public record PatchValues(string Condition, string Acquired);

public class CollectedCardResponse
{
    public int Id { get; set; }
    public StaticValues StaticValues { get; }
    public PatchValues PatchValues { get; set; }

    public CollectedCardResponse(StaticValues staticValues, PatchValues patchValues)
    {
        StaticValues = staticValues;
        PatchValues = patchValues;
    }
} */

