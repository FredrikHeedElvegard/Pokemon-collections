import { useAuth, useUser } from "@clerk/react";
import { createFileRoute } from "@tanstack/react-router";
import { getCollection } from "../api/getCollection";
import { toast } from "react-toastify";

export const Route = createFileRoute("/collection")({
  component: Collection,
});

function Collection() {
  const { user } = useUser();
  const { getToken } = useAuth();

  const { data, isLoading, isPending, isError } = useQuery({
    queryKey: ["getCollection"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) {
        toast.error("User not logged in");
        return;
      }
      const collection = await getCollection(token, user!.username!);
      return collection;
    },
    enabled: user && user.username,
  });

  return <div>Hello "/collection"!</div>;
}
