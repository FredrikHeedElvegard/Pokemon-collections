import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Gallery } from "../components/Gallery";
import { Form } from "../components/Form";
import { fetchPokemonCards } from "../apiCalls";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { data, isLoading, isPending, isError } = useQuery({
    queryKey: ["salties"],
    queryFn: fetchPokemonCards,
    staleTime: 5000,
  });

  return (
    <div className="top-level-container">
      <Form />
      <Gallery
        cards={data!}
        isLoading={isLoading}
        isError={isError}
        isPending={isPending}
      />
    </div>
  );
}
