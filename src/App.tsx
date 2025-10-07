// src/App.tsx
import React, { useState } from "react";
import type { Wish } from "./types";
import { WishImporter } from "./components/WishImporter";
import { calculatePity } from "./utils/pity";

function App() {
  const [wishes, setWishes] = useState<Wish[]>([]);

  const stats = calculatePity(wishes);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Genshin Wish/Pity Tracker</h1>
      <WishImporter onWishesImported={setWishes} />

      {wishes.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Stats</h2>
          <ul className="list-disc pl-5">
            <li>Total Pulls: {stats.totalPulls}</li>
            <li>5★ Count: {stats.fiveStarCount}</li>
            <li>4★ Count: {stats.fourStarCount}</li>
            <li>Current 5★ Pity: {stats.currentPity}</li>
          </ul>

          <h2 className="text-xl font-semibold mt-6 mb-2">Pull History</h2>
          <table className="table-auto border-collapse border border-gray-300 w-full">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-2 py-1">Name</th>
                <th className="border px-2 py-1">Rarity</th>
                <th className="border px-2 py-1">Banner</th>
                <th className="border px-2 py-1">Date</th>
              </tr>
            </thead>
            <tbody>
              {wishes.map((wish) => (
                <tr key={wish.id}>
                  <td className="border px-2 py-1">{wish.name}</td>
                  <td className="border px-2 py-1">{wish.rarity}★</td>
                  <td className="border px-2 py-1">{wish.banner}</td>
                  <td className="border px-2 py-1">{new Date(wish.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
