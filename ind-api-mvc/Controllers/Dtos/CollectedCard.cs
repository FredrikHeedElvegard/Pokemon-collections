using System;
using System.Data.SqlTypes;

namespace ind_api_mvc.Controllers.Dtos;


public record StaticValues(string Name, string ImgUrl);

public record PatchValues(string Condition, string Acquired);

public class CollectedCard
{
    public int Id { get; set; }
    public StaticValues StaticValues { get; }
    public PatchValues PatchValues { get; set; }

    public CollectedCard(StaticValues staticValues, PatchValues patchValues)
    {
        StaticValues = staticValues;
        PatchValues = patchValues;
    }
}

