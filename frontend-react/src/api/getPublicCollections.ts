export type PublicCollection = {
  id: number;
  userName: string;
};

export const getPublicCollections = async (
  token: string | null,
): Promise<PublicCollection[]> => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}Collections`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Failed to load collections: ${res.status}`);
  return res.json();
};
