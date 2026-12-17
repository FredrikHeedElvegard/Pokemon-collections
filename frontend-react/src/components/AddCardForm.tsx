import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addCardToCollection } from "../api/addCardToCollection";
import { useAuth, useUser } from "@clerk/react";

type Props = { cardId: string; collectionId: number };

export const AddCardForm = ({ cardId, collectionId }: Props) => {
  const [condition, setCondition] = useState("Near Mint");
  const [acquired, setAcquired] = useState("");
  const { user, isSignedIn, isLoaded } = useUser();
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const addCard = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      addCardToCollection(token!, user!.username!, {
        cardId,
        condition,
        acquired,
      });
    },
    onSuccess: () => {
      toast.success("Card added!");
      queryClient.invalidateQueries({
        queryKey: ["collection", collectionId],
      });
    },
  });

  if (!isLoaded) return <div>Loading</div>;
  if (!isSignedIn) return <div>Sign in to add cards to collection</div>;
  if (!user.username)
    return <div>Add a username to your account to add cards to collection</div>;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    addCard.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 text-sm">
      <select
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        aria-label="Condition"
        className="w-full rounded-lg border border-slate-300 bg-white px-2 py-2"
      >
        <option>Mint</option>
        <option>Near Mint</option>
        <option>Excellent</option>
        <option>Played</option>
        <option>Poor</option>
      </select>
      <input
        type="date"
        value={acquired}
        onChange={(e) => setAcquired(e.target.value)}
        aria-label="Date acquired"
        className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-2 py-2"
      />
      <button
        disabled={addCard.isPending}
        className="cursor-pointer rounded-lg bg-accent px-3 py-2 font-semibold text-white hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
      >
        {addCard.isPending ? "Adding..." : "Add to collection"}
      </button>
      {addCard.isSuccess && (
        <p className="text-green-700">Added to your collection</p>
      )}
      {addCard.isError && (
        <p className="text-red-700">Couldn't add the card. Try again.</p>
      )}
    </form>
  );
};
