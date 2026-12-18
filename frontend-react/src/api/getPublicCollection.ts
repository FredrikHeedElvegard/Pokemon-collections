import type { CollectedCard } from "../types"; // your existing type for collected cards

export const getPublicCollection = async (
  token: string | null,
  userName: string,
): Promise<CollectedCard[]> => {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}Collections/publicCollection/${encodeURIComponent(userName)}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (!res.ok) throw new Error(`Failed to load collection: ${res.status}`);
  return res.json();
};
