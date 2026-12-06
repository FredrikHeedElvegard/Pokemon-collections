import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { postUser } from "../apiCalls";

export const Form = () => {
  const queryClient = useQueryClient();

  const [input, setInput] = useState("");
  const [select, setSelect] = useState("jsfs");

  const { mutate, isPending } = useMutation({
    mutationFn: postUser,
    onSuccess: () => {
      toast.success("...");
      queryClient.invalidateQueries({ queryKey: ["salties"] });
      setInput("");
      setSelect("jsfs");
    },
    onError: (error) => {
      toast.error(error.message);
      setInput("");
      setSelect("jsfs");
    },
  });

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  if (isPending) return <div className="loader"></div>;

  return (
    <form onSubmit={(e) => handleSubmit(e)} data-cy="add-developer-form">
      <label htmlFor="name">Full name</label>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.currentTarget.value)}
        data-cy="developer-name-input"
        className="self-containing-label"
      />
      <label htmlFor="bootCamp">BootCamp</label>
      <select
        name="bootcamp"
        id="bootCamp"
        onChange={(e) => setSelect(e.currentTarget.value)}
        data-cy="developer-bootcamp-select"
        className="self-containing-label"
      >
        <option value="jsfs">jsfs</option>
        <option value="jfs">jfs</option>
        <option value="dnfs">dnfs</option>
      </select>
      <button data-cy="add-developer-button">Add developer</button>
    </form>
  );
};
