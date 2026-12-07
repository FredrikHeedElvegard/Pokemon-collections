const API_URL = import.meta.env.VITE_API_URL;

type AddUserBody = { username: string; password: string };

export async function loginUser(body: AddUserBody) {
  const res = await fetch(`${API_URL}Collections/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: body.username,
      password: body.password,
    }),
  });

  if (!res.ok) throw new Error(`Could not login (${res.status})`);
  return res.json();
}
