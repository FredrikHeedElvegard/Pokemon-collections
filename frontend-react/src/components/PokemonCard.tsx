import React from "react";
import type { Card } from "../types";
import { Form } from "./Form";
import { postUser } from "../apiCalls";
import { useMutation } from "@tanstack/react-query";

export const PokemonCard = ({ card }: { card: Card }) => {
  const login = useMutation({ mutationFn: postUser });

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
        <Form
          fields={[
            { name: "username", label: "Username" },
            { name: "password", label: "Password", type: "password" },
          ]}
          submitLabel="Log in"
          onSubmit={(v) => login.mutate()}
          isSubmitting={login.isPending}
        />
      </div>
    </div>
  );
};
