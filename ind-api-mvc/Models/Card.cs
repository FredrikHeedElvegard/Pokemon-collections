using System;

namespace ind_api_mvc.Models;

public class Card
{
    public string Id { get; set; }
    public string Name { get; set; }
    public string ImgUrl { get; set; }
    public Set Set { get; set; }
    public string SetId { get; set; }
    public List<CollectedCard> CollectedCards { get; set; }
}
