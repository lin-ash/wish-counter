import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function UserSearch() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = () => {
        if (query.trim()) {
            navigate(`/view/${encodeURIComponent(query.trim())}`)
        }
    };

    return (
        <div className="mb-4 flex gap-2">
            <input
                type="text"
                placeholder="Enter UID or nickname"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border rounded px-2 py-1 flex-1"
            />
            <button
                onClick={handleSearch}
                className="bg-blue-500 text-white px-3 py-1 rounded"
            >
                View
            </button>
        </div>
    );
}