import type { Card, CardBrief } from "../types";

export const searchCards = async (term: string): Promise<Card[]> => {
  const rawCardsData = await fetch(
    `https://api.tcgdex.net/v2/en/cards?name=${term}`,
  );

  if (!rawCardsData.ok) throw new Error("Search failed");

  const cards: CardBrief[] = await rawCardsData.json();

  const detCards: Card[] = [];

  for (let i = 0; i < cards.length; i++) {
    const card: Card | null = await GetCard(cards[i].id);
    if (
      card &&
      card?.pricing?.cardmarket?.avg &&
      card?.image &&
      card?.set?.name &&
      card?.illustrator
    ) {
      detCards.push(card);
    }
  }

  return detCards;
};

export async function GetCard(id: string): Promise<Card | null> {
  try {
    const getRequest = await fetch(`https://api.tcgdex.net/v2/en/cards/${id}`);
    if (getRequest.ok) {
      const card: Card = await getRequest.json();
      return card;
    }
  } catch (err) {
    if (err instanceof Error) console.log(err.message);
    else console.log(err);
  }

  return null;
}
