const API_URL = import.meta.env.VITE_API_URL;

type AddCardBody = { cardId: string; condition: string; acquired: string };

export async function addCardToCollection(
  token: string,
  userName: string,
  body: AddCardBody,
) {
  const res = await fetch(`${API_URL}Collections`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      userName,
      condition: body.condition,
      acquired: body.acquired,
      cardId: body.cardId,
    }),
  });

  if (!res.ok) throw new Error(`Could not add card (${res.status})`);
  return res.json();
}
