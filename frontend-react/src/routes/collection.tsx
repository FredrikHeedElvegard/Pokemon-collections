import { useAuth, useUser } from "@clerk/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getCollection } from "../api/getCollection";
import { toast } from "react-toastify";
import type { CollectedCard as CollectedCardType } from "../types";
import { useQuery } from "@tanstack/react-query";
import { CollectedCard } from "../components/CollectedCard";
import { PublicToggle } from "../components/PublicToggle";

export const Route = createFileRoute("/collection")({
  component: Collection,
});

function Collection() {
  const { user } = useUser();
  const { getToken } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["getCollection"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) {
        toast.error("User not logged in");
        throw new Error("User not logged in");
      }
      const collection: CollectedCardType[] = await getCollection(
        token,
        user!.username!,
      );
      return collection;
    },
    enabled: !!user && !!user.username,
  });

  if (!user) return <div>Login to see your collection</div>;
  if (!user.username)
    return <div>Create a user name to see you collection</div>;

  if (isLoading) return <div>Loading cards</div>;
  if (isError) return <div>Error loading cards</div>;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <PublicToggle />
      <div className="mb-6 flex items-baseline justify-between">
        <h1>My collection</h1>
        <p className="text-muted">{data!.length} cards</p>
      </div>

      {data!.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center shadow-md">
          <p className="mb-4 text-muted">You don't have any cards yet.</p>
          <Link
            to="/"
            className="inline-block rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:brightness-110"
          >
            Find your first card
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {data!.map((c, i) => (
            <CollectedCard key={i} card={c} />
          ))}
        </div>
      )}
    </main>
  );
}
