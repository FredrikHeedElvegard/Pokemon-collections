import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { getPublicCollection } from "../api/getPublicCollection";
import { CollectedCard } from "../components/CollectedCard";

export const Route = createFileRoute("/publiccollection/$userName")({
  component: PublicCollection,
});

function PublicCollection() {
  const { userName } = Route.useParams();
  const { getToken } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["publicCollection", userName],
    queryFn: async () => getPublicCollection(await getToken(), userName),
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link
        to="/otherscollections"
        className="text-sm text-muted hover:text-ink"
      >
        ← All collectors
      </Link>

      <div className="mt-2 mb-6 flex items-baseline justify-between">
        <h1>{userName}'s collection</h1>
        {data && <p className="text-muted">{data.length} cards</p>}
      </div>

      {isLoading && <p className="text-muted">Loading collection...</p>}
      {isError && (
        <p className="rounded-2xl bg-white p-10 text-center text-muted shadow-md">
          This collection doesn't exist or isn't public.
        </p>
      )}
      {data?.length === 0 && (
        <p className="rounded-2xl bg-white p-10 text-center text-muted shadow-md">
          {userName} hasn't added any cards yet.
        </p>
      )}

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {data?.map((c, i) => (
          <CollectedCard key={i} card={c} />
        ))}
      </div>
    </main>
  );
}
