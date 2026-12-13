import type { CollectedCard } from "../types";
const API_URL = import.meta.env.VITE_API_URL;

export const getCollection = async (
  token: string,
  userName: string,
): Promise<CollectedCard[]> => {
  const res = await fetch(`${API_URL}Collections/${userName}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`Could not load collection (${res.status})`);

  const collection: { collectedCards: CollectedCard[] } = await res.json();
  return collection.collectedCards;
};
