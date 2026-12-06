import { useState, type FormEvent } from "react";

export const SearchForm = ({
  onSearch,
}: {
  onSearch: (term: string) => void;
}) => {
  const [term, setTerm] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(term.trim());
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search cards..."
      />
      <button>Search</button>
    </form>
  );
};
