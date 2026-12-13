using ind_api_mvc.Dtos;
using ind_api_mvc.Models;

public static class FakeData
{
    public static readonly CollectedCardPost _fakePost = new CollectedCardPost(
               "randomUser",
               "1980",
               "rough",
               "randomCardId1"
               );

    public static readonly TcgdexCard _fakeTcgCard = new TcgdexCard(
                "randomCardId1",
                "Charizard",
                "",
                "",
                null,
                new TcgdexSet("randomSetId1", "FakeSetName"),
                null
                );


    public static CollectedCard GetFakeCollectedCard()
    {
        var set = new Set { ID = "randomSetId2", Name = "Test Set" };
        var card = new Card { Id = "randomCardId2", Name = "Blastoise", ImgUrl = "FakeUrl", Set = set };
        var collection = new Collection { OwnerId = "randomUserId2", UserName = "Ash" };

        return new CollectedCard
        {
            Condition = "Rough",
            Acquired = "1980",
            Card = card,
            Collection = collection
        };
    }

    public static Collection GetFakeCollection(string ownerId)
    {
        var set = new Set { ID = "randomSetId3", Name = "Base Set" };
        var card = new Card { Id = "randomCardId3-4", Name = "Charizard", ImgUrl = "https://example.com/charizard", Set = set };

        return new Collection
        {
            Id = 1,
            OwnerId = ownerId,
            UserName = "Misty",
            CollectedCards =
            [
                new CollectedCard { Id = 1, Condition = "Mint", Acquired = "2024", Card = card }
            ]
        };
    }
}
