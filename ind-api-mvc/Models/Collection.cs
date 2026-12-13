using System;

namespace ind_api_mvc.Models;

public class Collection
{
    public int Id { get; set; }
    public string OwnerId { get; set; }
    public string UserName { get; set; }
    public List<CollectedCard> CollectedCards { get; set; } = new();
}
