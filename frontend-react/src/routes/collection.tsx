import { useAuth, useUser } from "@clerk/react";
import { createFileRoute } from "@tanstack/react-router";
import { getCollection } from "../api/getCollection";
import { toast } from "react-toastify";
import type { CollectedCard } from "../types";
import { useQuery } from "@tanstack/react-query";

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
      const collection: CollectedCard[] = await getCollection(
        token,
        user!.username!,
      );
      return collection;
    },
    enabled: !!user && !!user.username,
  });

  if (isLoading) return <div>Loading cards</div>;
  if (isError) return <div>Error loading cards</div>;

  return (
    <>
      <ul>
        {data!.map((c, i) => (
          <li key={i}>
            <div>{c.cardName}</div>
            <img src={c.imgUrl + "/high.webp"} alt={c.cardName} />
          </li>
        ))}
      </ul>
    </>
  );
}
