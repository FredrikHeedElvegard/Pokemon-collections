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
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search cards..."
        aria-label="Search cards"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 focus:border-ink focus:outline-2 focus:outline-ink"
      />
      <button className="cursor-pointer rounded-lg bg-accent px-6 py-3 font-semibold text-white hover:brightness-110">
        Search
      </button>
    </form>
  );
};
