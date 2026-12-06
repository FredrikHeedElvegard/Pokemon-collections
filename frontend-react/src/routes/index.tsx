import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Gallery } from "../components/Gallery";
import { Form } from "../components/Form";
import { fetchPokemonCards, postUser } from "../apiCalls";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { data, isLoading, isPending, isError } = useQuery({
    queryKey: ["salties"],
    queryFn: fetchPokemonCards,
    staleTime: 5000,
  });

  const login = useMutation({ mutationFn: postUser });

  return (
    <div className="top-level-container">
      <Form
        fields={[
          { name: "username", label: "Username" },
          { name: "password", label: "Password", type: "password" },
        ]}
        submitLabel="Log in"
        onSubmit={(v) => login.mutate()}
        isSubmitting={login.isPending}
      />
      <Gallery
        cards={data!}
        isLoading={isLoading}
        isError={isError}
        isPending={isPending}
      />
    </div>
  );
}
