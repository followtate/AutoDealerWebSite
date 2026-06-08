import { useState } from "react";
import { Search } from "lucide-react";

export default function CarSearch({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-xl mx-auto">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Поиск по модели или бренду..."
        className="w-full bg-surface-light/80 backdrop-blur-sm border border-white/10 rounded-full py-3 pl-6 pr-12 text-white placeholder-white/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/50 transition"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2"
      >
        <Search size={20} />
      </button>
    </form>
  );
}
