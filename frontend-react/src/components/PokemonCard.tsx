import React from "react";
import type { Card } from "../types";

export const PokemonCard = ({ card }: { card: Card }) => {
  return (
    <>
      <img className="card" src={`${card.image}/high.webp`} alt={card.name} />
    </>
  );
};
