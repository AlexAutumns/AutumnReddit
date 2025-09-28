import React, { useState } from "react";
import { useSearch } from "../../hooks/useSearch";

const SearchBar: React.FC = () => {
    const [query, setQuery] = useState("");
    const { searchPosts } = useSearch();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            searchPosts(query.trim());
            setQuery("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex items-center">
            <input
                type="text"
                placeholder="Search subreddits or posts"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="px-3 py-1 rounded-l-md bg-gray-800 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
                type="submit"
                className="px-3 py-1 rounded-r-md bg-orange-500 hover:bg-orange-600 text-gray-100"
            >
                🔍
            </button>
        </form>
    );
};

export default SearchBar;
