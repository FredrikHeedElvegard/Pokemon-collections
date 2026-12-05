using System;

namespace ind_api_mvc.Models;

public record StaticValues(string Name, string ImgUrl);

public record PatchValues(string Condition, string Acquired);

public class CollectedCard
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string ImgUrl { get; set; }
    public string Condition { get; set; }
    public string Acquired { get; set; }
}
