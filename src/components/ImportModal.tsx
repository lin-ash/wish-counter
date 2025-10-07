import { useState } from "react";
import { fetchAllWishes } from "../utils/api";
import { saveAuthUrl, saveWishes } from "../utils/storage";

export const ImportModal = ({ onClose, onImported }) => {
    const [url, setUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleImport() {
        try {
            setLoading(true);
            saveAuthUrl(url);
            const data = await fetchAllWishes(url, "301"); // Character banner
            saveWishes(data);
            onImported(data);
            onClose();
        } catch (err) {
            setError("Failed to fetch wishes. Check your URL.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="p-4 border rounded-lg shadow bg-white">
            <h2 className="font-bold text-lg mb-2">Import from Genshin</h2>
            <input 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste your Genshin wish history URL..."
                className="w-full border p-2 rounded mb-2"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div className="flex justify-end gap-2">
                <button onClick={onClose} className="text-gray-600">Cancel</button>
                <button
                    onClick={handleImport}
                    disabled={loading}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                    {loading ? "Importing..." : "Import"}
                </button>
            </div>
        </div>
    );
};