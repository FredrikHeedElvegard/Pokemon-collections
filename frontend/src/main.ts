import "./style.css";
import { TestImages } from "./TestFiles/ImageTest";
import { APITest1, APITest2 } from "./TestFiles/ApiTest";
import { GetCards } from "./LogicFiles/GetCards";
import type { CardBrief } from "./LogicFiles/GetCards";
import { DisplayCards } from "./LogicFiles/DisplayCards.ts";

async function SearchCards(searchText: string, isOrderOnPrize: Boolean) {
  const cardListUlEl = document.querySelector<HTMLUListElement>("#CardList");
  cardListUlEl?.replaceChildren();

  const cards: CardBrief[] = await GetCards(searchText);

  await DisplayCards(cards, isOrderOnPrize);
}

const searchBarEl = document.querySelector("#SearchBar");
const searchBarInput = searchBarEl?.children[0] as HTMLInputElement;
const searchButton = searchBarEl?.children[1];
const searchButtonHighestPrize = searchBarEl?.children[2];

if (searchBarInput) {
  searchButton?.addEventListener("click", () =>
    SearchCards(searchBarInput.value, false),
  );
  searchButtonHighestPrize?.addEventListener("click", () =>
    SearchCards(searchBarInput.value, true),
  );
}
