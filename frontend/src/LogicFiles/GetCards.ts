export type CardBrief =
    {
        id: string,
        localID: string,
        name: string
    }
    
export type Card = {
    id: string,
    name:string,
    illustrator: string,
    image: string
    pricing:
    {
        cardmarket:
        {
            avg: number
        }
    }
    set:
    {
        name: string
    }
    variants:
    {
        firstEdition: Boolean,
    }
}

export async function GetCards(searchText: string): Promise<CardBrief[]>
{

    try
    {
        const rawCardsData = await fetch(`https://api.tcgdex.net/v2/en/cards?name=${searchText}`);
        if (!rawCardsData.ok)
            throw new Error("Search failed");
        const cards: CardBrief[] = await rawCardsData.json();
        return cards;
    }
    catch (err: unknown)
    {
        if (err instanceof (Error))
            console.log(err.message);
        else
            console.log(err);
    }

    
    return [];
}

export async function GetCard(id: string) : Promise<Card | null>
{
    try {
        const getRequest = await fetch(`https://api.tcgdex.net/v2/en/cards/${id}`);
        if (getRequest.ok)
        {
            const card: Card = await getRequest.json();
            return card;
        }
        
    } catch (err) {
        if (err instanceof (Error))
            console.log(err.message);
        else
            console.log(err);
    }

    return null;
    
}