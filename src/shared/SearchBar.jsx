import { useState } from "react";

export default function SearchBar({ defaultValue = "", onSubmit }) {
  const [text, setText] = useState(defaultValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(text.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search movies..."
        className="flex-1 rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 text-white text-sm font-medium hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
}
