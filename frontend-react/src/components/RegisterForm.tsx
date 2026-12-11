/* import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { registerUser } from "../api/users";

export const RegisterForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");

  const register = useMutation({
    mutationFn: registerUser,
    onSuccess: () => toast.success("Account created!"),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password !== repeat) {
      toast.error("Passwords don't match");
      return;
    }
    register.mutate({ username, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <input
        type="password"
        value={repeat}
        onChange={(e) => setRepeat(e.target.value)}
        placeholder="Repeat password"
      />
      <button disabled={register.isPending}>Create account</button>
    </form>
  );
};
 */
