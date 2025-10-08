import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import { calculatePity } from "../utils/pity";
import type { Wish } from "../types/wish";

export const WishDashboard: React.FC = () => {
  const [uid, setUid] = useState("");
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!uid) return;
    setLoading(true);
    setError(null);

    try {
      // Fetch user to verify existence
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("*")
        .eq("uid", uid)
        .single();

      if (userError || !userData) {
        throw new Error("User not found.");
      }

      // Fetch their wishes
      const { data: wishData, error: wishError } = await supabase
        .from("wishes")
        .select("*")
        .eq("uid", uid)
        .order("time", { ascending: false });

      if (wishError) throw wishError;
      setWishes(wishData || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to fetch data.");
    } finally {
      setLoading(false);
    }
  };

  const stats = calculatePity(wishes);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Wish Dashboard</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter UID"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
          className="border rounded px-3 py-2 flex-1"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {wishes.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-2">Stats</h2>
          <ul className="list-disc pl-5 mb-4">
            <li>Total Pulls: {stats.totalPulls}</li>
            <li>5★ Count: {stats.fiveStarCount}</li>
            <li>4★ Count: {stats.fourStarCount}</li>
            <li>Current 5★ Pity: {stats.currentPity}</li>
          </ul>

          <h2 className="text-xl font-semibold mb-2">Wish History</h2>
          <table className="table-auto border-collapse border border-gray-300 w-full text-sm">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-2 py-1">Name</th>
                <th className="border px-2 py-1">Rarity</th>
                <th className="border px-2 py-1">Banner</th>
                <th className="border px-2 py-1">Time</th>
              </tr>
            </thead>
            <tbody>
              {wishes.map((w) => (
                <tr key={w.id}>
                  <td className="border px-2 py-1">{w.name}</td>
                  <td className="border px-2 py-1">{w.rarity}★</td>
                  <td className="border px-2 py-1">{w.banner}</td>
                  <td className="border px-2 py-1">{w.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
