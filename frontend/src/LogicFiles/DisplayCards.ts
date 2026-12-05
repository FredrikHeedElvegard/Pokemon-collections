import { GetCard } from "./GetCards";
import type { Card, CardBrief } from "./GetCards";

export async function DisplayCards(cards: CardBrief[], isFiltered: Boolean) {
  const cardListUlEl = document.querySelector<HTMLUListElement>("#CardList");
  cardListUlEl?.replaceChildren();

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

  if (isFiltered) {
    console.log("FILTREIRININNININI");
    detCards.sort(
      (a, b) => b.pricing.cardmarket.avg - a.pricing.cardmarket.avg,
    );
  }

  for (let i = 0; i < detCards.length; i++) {
    const element = detCards[i];

    if (cardListUlEl) DisplayCard(element, cardListUlEl);
  }
}

function DisplayCard(card: Card, cardUl: HTMLUListElement) {
  const cardLiEl = document.createElement("li");
  cardLiEl.classList.add("CardDisplay");
  const textEl = GetCardTextEl(card);
  const imgEl = document.createElement("img");

  const formEl = DisplayForm(card.id);

  imgEl.src = `${card.image}/high.webp`;

  cardLiEl.appendChild(imgEl);
  cardLiEl.appendChild(textEl);
  cardLiEl.appendChild(formEl);
  cardUl?.appendChild(cardLiEl);
}

function GetCardTextEl(card: Card): HTMLUListElement {
  const ulEl = document.createElement("ul");
  const li1 = document.createElement("li");
  const li2 = document.createElement("li");
  const li3 = document.createElement("li");
  li1.textContent = `${card.name} from the set ${card.set.name}`;
  li2.textContent = `Illustrator: ${card.illustrator}`;
  li3.textContent = `Avarage prize of a raw card: ${card.pricing.cardmarket.avg} euros`;

  ulEl.appendChild(li1);
  ulEl.appendChild(li2);
  ulEl.appendChild(li3);
  return ulEl;
}

function DisplayForm(id: string): HTMLElement {
  const formEl = document.createElement("div");

  const addToCollectionButtonEl = document.createElement("button");
  addToCollectionButtonEl.textContent = "Add to collection";

  const inputEl: HTMLInputElement = document.createElement("input");

  inputEl.placeholder = "Condition";
  const inputEl2: HTMLInputElement = document.createElement("input");

  inputEl2.placeholder = "Aquired";

  addToCollectionButtonEl.addEventListener("click", () =>
    addToCollection(id, inputEl.value, inputEl2.value),
  );

  formEl.appendChild(inputEl);
  formEl.appendChild(inputEl2);
  formEl.appendChild(addToCollectionButtonEl);

  return formEl;
}

function addToCollection(id: string, condition: string, aquired: string) {
  fetch(`${import.meta.env.VITE_API_URL}Collections`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      collectionId: 1,
      acquired: aquired,
      condition: condition,
      cardId: id,
    }),
  });
}
