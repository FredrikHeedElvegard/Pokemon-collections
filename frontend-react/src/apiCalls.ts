import type { Card, CardBrief } from "./types.ts";

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const standardDelay = 750;

/* export const postUser = async (saltie: NewSaltie): Promise<Saltie> => {
  const res = await fetch("http://localhost:3001/api/salties", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(saltie),
  });

  if (!res.ok) throw new Error("Request denied");
  const newSaltieObject = (await res.json()) as {
    developer: Saltie;
  };
  await delay(standardDelay);
  return newSaltieObject.developer;
}; */
