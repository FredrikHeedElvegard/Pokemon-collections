export const setCollectionPublic = async (
  token: string | null,
  isPublic: boolean,
) => {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}Collections/setpublic/${isPublic}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (!res.ok) throw new Error(`Failed: ${res.status}`);
};
