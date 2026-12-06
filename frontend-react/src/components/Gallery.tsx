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
  if (isLoading) return <div className="loader"></div>;
  if (isError) return <div>There was an error loading the gallery</div>;
  if (isPending) return <div>No data has been set yet...</div>;

  const handleClick = () => {};

  return (
    <div>
      <h1>Gallery</h1>
      {cards.map((c) => (
        <PokemonCard key={c.id} card={c} />
      ))}
    </div>
  );
};
