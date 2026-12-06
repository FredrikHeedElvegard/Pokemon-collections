import type { Card, CardBrief } from "./types.ts";

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const standardDelay = 750;

export const fetchPokemonCards = async (): Promise<Card[]> => {
  const rawCardsData = await fetch(
    `https://api.tcgdex.net/v2/en/cards?name=venusaur`,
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

export const postUser = () => {};

/* export const postUser = async (saltie: NewSaltie): Promise<Saltie> => {
  const res = await fetch("http://localhost:3001/api/salties", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(saltie),
  });

  if (!res.ok) throw new Error("Request denied");
  const newSaltieObject = (await res.json()) as {
    developer: Saltie;
  };
  await delay(standardDelay);
  return newSaltieObject.developer;
}; */
