import React from "react";
import type { Wish } from "../types/wish";

interface Props {
  wishes: Wish[];
}

export const WishTable: React.FC<Props> = ({ wishes }) => {
  return (
    <div className="overflow-x-auto">
      <table className="table-auto border-collapse border border-gray-300 w-full text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Rarity</th>
            <th className="border px-2 py-1">Banner</th>
            <th className="border px-2 py-1">Date</th>
          </tr>
        </thead>
        <tbody>
          {wishes.map((w) => (
            <tr key={w.id}>
              <td className="border px-2 py-1">{w.name}</td>
              <td className="border px-2 py-1">{w.rarity}★</td>
              <td className="border px-2 py-1">{w.banner}</td>
              <td className="border px-2 py-1">{new Date(w.time).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
