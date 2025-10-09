// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export function UserSearch() {
//     const [query, setQuery] = useState("");
//     const navigate = useNavigate();

//     const handleSearch = () => {
//         if (query.trim()) {
//             navigate(`/view/${encodeURIComponent(query.trim())}`)
//         }
//     };

//     return (
//         <div className="mb-4 flex gap-2">
//             <input
//                 type="text"
//                 placeholder="Enter UID or nickname"
//                 value={query}
//                 onChange={(e) => setQuery(e.target.value)}
//                 className="border rounded px-2 py-1 flex-1"
//             />
//             <button
//                 onClick={handleSearch}
//                 className="bg-blue-500 text-white px-3 py-1 rounded"
//             >
//                 View
//             </button>
//         </div>
//     );
// }

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const UserSearch = ({ onSearch }: { onSearch: (uid: string) => void }) => {
  const [uid, setUid] = useState("");
  const [suggestions, setSuggestions] = useState<{ uid: string }[]>([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("uid")
        .order("last_upload", { ascending: false })
        .limit(5); // show last 5 users

      if (error) console.error("Error fetching suggestions:", error);
      else setSuggestions(data || []);
    };

    fetchSuggestions();
  }, []);

  const handleSearch = () => {
    if (uid.trim()) onSearch(uid.trim());
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter UID..."
          value={uid}
          onChange={(e) => setUid(e.target.value)}
          className="border rounded px-3 py-2 w-full"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Search
        </button>
      </div>

      {/* Suggested UIDs Section */}
      {suggestions.length > 0 && (
        <div className="mt-4 bg-gray-50 border rounded-lg p-3">
          <p className="font-semibold mb-2">Suggested UIDs</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s.uid}
                onClick={() => onSearch(s.uid)}
                className="text-blue-600 bg-white border border-blue-200 px-3 py-1 rounded hover:bg-blue-50 transition"
              >
                {s.uid}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
