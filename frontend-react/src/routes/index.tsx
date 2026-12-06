import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Gallery } from "../components/Gallery";
import { useState } from "react";
import { searchCards } from "../api/searchCards";
import { SearchForm } from "../components/SearchForm";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [term, setTerm] = useState("");

  const { data, isLoading, isPending, isError } = useQuery({
    queryKey: ["search", term],
    queryFn: () => searchCards(term),
    enabled: term !== "",
  });

  return (
    <div className="top-level-container">
      <SearchForm onSearch={setTerm} />
      <h1>Gallery</h1>
      <Gallery
        cards={data!}
        isLoading={isLoading}
        isError={isError}
        isPending={isPending}
      />
    </div>
  );
}
