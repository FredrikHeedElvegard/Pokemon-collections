import React from "react";
import type { Card } from "../types";
import { Form } from "./Form";

export const PokemonCard = ({ card }: { card: Card }) => {
  return (
    <div className="cardAndInfo">
      <div className="cardInfo">
        <h2>{card.name}</h2>
        {card.illustrator && (
          <p>
            <span>Illustrator:</span> {card.illustrator}
          </p>
        )}
        {card.pricing && (
          <p>
            <span>Avg raw price:</span> {card.pricing.cardmarket.avg}
          </p>
        )}
        {card.set?.name && (
          <p>
            <span>Set:</span> {card.set.name}
          </p>
        )}
      </div>

      <img className="card" src={`${card.image}/high.webp`} alt={card.name} />

      <div className="cardForm">
        <Form />
      </div>
    </div>
  );
};
