namespace ind_api_mvc.Models.External;

public record TcgdexCard(
    string Id,
    string Name,
    string? Illustrator,
    string? Image,
    TcgdexPricing? Pricing,
    TcgdexSet Set,
    TcgdexVariants? Variants
);

public record TcgdexPricing(TcgdexCardmarket? Cardmarket);

public record TcgdexCardmarket(decimal? Avg);

public record TcgdexSet(string Id, string Name);

public record TcgdexVariants(bool FirstEdition);