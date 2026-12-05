using System;

namespace ind_api_mvc.Models;

public class CollectedCard
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string ImgUrl { get; set; }
    public string Condition { get; set; }
    public string Acquired { get; set; }
}
