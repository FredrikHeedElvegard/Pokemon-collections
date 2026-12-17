import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Gallery } from "../components/Gallery";
import { useState } from "react";
import { searchCards } from "../api/searchCards";
import { SearchForm } from "../components/SearchForm";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [term, setTerm] = useState(sessionStorage.getItem("searchTerm") ?? "");

  const { data, isLoading, isPending, isError } = useQuery({
    queryKey: ["search", term],
    queryFn: () => searchCards(term),
    enabled: term !== "",
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="mb-8 rounded-2xl bg-white p-6 shadow-md">
        <h1 className="mb-1">Find Pokémon cards</h1>
        <p className="mb-5 text-muted">
          Search for a card and add it to your collection.
        </p>
        <SearchForm
          onSearch={(searchTerm: string) => {
            sessionStorage.setItem("searchTerm", searchTerm);
            setTerm(searchTerm);
          }}
        />
      </section>

      <Gallery
        cards={data!}
        isLoading={isLoading}
        isError={isError}
        isPending={isPending}
      />
    </main>
  );
}
