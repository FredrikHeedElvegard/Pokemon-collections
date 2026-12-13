import { useAuth, useUser } from "@clerk/react";
import { createFileRoute } from "@tanstack/react-router";
import { getCollection } from "../api/getCollection";
import { toast } from "react-toastify";
import type { CollectedCard as CollectedCardType } from "../types";
import { useQuery } from "@tanstack/react-query";
import { CollectedCard } from "../components/CollectedCard";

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
    <>
      {data!.map((c, i) => (
        <CollectedCard key={i} card={c} />
      ))}
    </>
  );
}
