import type { Card } from "../types";
import { AddCardForm } from "./AddCardForm";

export const PokemonCard = ({ card }: { card: Card }) => {
  return (
    <article className="flex flex-col rounded-xl bg-white p-3 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      {card.image ? (
        <img
          className="aspect-[63/88] w-full rounded-lg object-contain"
          src={`${card.image}/high.webp`}
          alt={card.name}
          loading="lazy"
        />
      ) : (
        <div className="flex aspect-[63/88] w-full items-center justify-center rounded-lg bg-slate-100 text-sm text-muted">
          No image
        </div>
      )}

      <h2 className="mt-3 text-lg leading-tight">{card.name}</h2>

      <div className="mt-1 mb-3 text-sm text-muted">
        {card.set?.name && <p>{card.set.name}</p>}
        {card.illustrator && <p>Illustrator: {card.illustrator}</p>}
        {card.pricing?.cardmarket?.avg != null && (
          <p className="mt-1 font-semibold text-ink">
            €{card.pricing.cardmarket.avg.toFixed(2)}
          </p>
        )}
      </div>

      <div className="mt-auto">
        <AddCardForm cardId={card.id} collectionId={1} />
      </div>
    </article>
  );
};
