import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { getPublicCollections } from "../api/getPublicCollections";

export const Route = createFileRoute("/otherscollections")({
  component: OthersCollections,
});

function OthersCollections() {
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["publicCollections"],
    queryFn: async () => getPublicCollections(await getToken()),
  });

  const handleClickUser = (userName: string) => {
    navigate({ to: "/publiccollection/$userName", params: { userName } });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-1">Collectors</h1>
      <p className="mb-6 text-muted">
        Browse collections that other people have made public.
      </p>

      {isLoading && <p className="text-muted">Loading collectors...</p>}
      {isError && (
        <p className="text-red-700">Couldn't load collectors. Try again.</p>
      )}
      {data?.length === 0 && (
        <p className="rounded-2xl bg-white p-10 text-center text-muted shadow-md">
          No public collections yet.
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {data?.map((c) => (
          <button
            key={c.id}
            onClick={() => handleClickUser(c.userName)}
            className="cursor-pointer rounded-xl bg-white p-5 text-left font-semibold shadow-md transition hover:-translate-y-1 hover:shadow-xl"
          >
            {c.userName}
          </button>
        ))}
      </div>
    </main>
  );
}
