using System;

namespace ind_api_mvc.Models;

public class CollectedCard
{
    public int Id { get; set; }
    public string Condition { get; set; }
    public string Acquired { get; set; }
    public Card Card { get; set; }
    public string CardId { get; set; }

    public Collection Collection { get; set; }
    public int CollectionID { get; set; }
}
