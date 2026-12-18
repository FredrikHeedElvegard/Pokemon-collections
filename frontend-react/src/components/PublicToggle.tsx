import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { setCollectionPublic } from "../api/setCollectionPublic";

export const PublicToggle = () => {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => setCollectionPublic(await getToken(), true),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publicCollections"] });
    },
  });

  return (
    <>
      <button
        onClick={() => mutation.mutate()}
        disabled={mutation.isPending || mutation.isSuccess}
        className="cursor-pointer rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:brightness-110 disabled:cursor-default disabled:opacity-60"
      >
        {mutation.isSuccess
          ? "Collection is public"
          : mutation.isPending
            ? "Saving..."
            : "Make collection public"}
      </button>

      {mutation.isSuccess && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-ink px-5 py-3 font-semibold text-white shadow-xl">
          🎉 Your collection is public now
        </div>
      )}
      {mutation.isError && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-red-700 px-5 py-3 font-semibold text-white shadow-xl">
          Couldn't make it public. Try again.
        </div>
      )}
    </>
  );
};
