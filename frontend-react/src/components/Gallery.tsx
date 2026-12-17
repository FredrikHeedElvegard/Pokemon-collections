import type { Card } from "../types";
import { PokemonCard } from "./PokemonCard";

export const Gallery = ({
  cards,
  isLoading,
  isError,
  isPending,
}: {
  cards: Card[];
  isLoading: boolean;
  isError: boolean;
  isPending: boolean;
}) => {
  if (isLoading)
    return (
      <div
        role="status"
        aria-label="Loading cards"
        className="grid animate-pulse grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="rounded-xl bg-white p-3 shadow-md">
            <div className="aspect-[63/88] w-full rounded-lg bg-slate-200" />
            <div className="mt-3 h-4 w-3/4 rounded bg-slate-200" />
            <div className="mt-2 h-3 w-1/2 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    );

  if (isError)
    return (
      <p className="py-12 text-center text-red-700">
        Couldn't load the cards. Try searching again.
      </p>
    );

  if (isPending)
    return (
      <p className="py-12 text-center text-muted">
        Search for a Pokémon to see its cards.
      </p>
    );

  //const handleClick = () => {};

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {cards.map((c) => (
        <PokemonCard key={c.id} card={c} />
      ))}
    </div>
  );
};
