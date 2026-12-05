using System;

namespace ind_api_mvc.Models;

public class Set
{
    public string ID { get; set; }
    public string Name { get; set; }

    public List<Card> Cards { get; set; }
}
