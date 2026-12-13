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
    <form onSubmit={handleSubmit}>
      <select value={condition} onChange={(e) => setCondition(e.target.value)}>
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
      />
      <button disabled={addCard.isPending}>Add to collection</button>
    </form>
  );
};
