import React from "react";
import type { Wish } from "../types/wish";

interface Props {
  wishes: Wish[];
}

export const StatsDisplay: React.FC<Props> = ({ wishes }) => {
  const totalPulls = wishes.length;
  const fiveStarCount = wishes.filter((w) => w.rarity === 5).length;
  const fourStarCount = wishes.filter((w) => w.rarity === 4).length;

  // Simple current pity: number of pulls since last 5★
  const lastFiveStarIndex = wishes.findIndex((w) => w.rarity === 5);
  const currentPity = lastFiveStarIndex === -1 ? totalPulls : lastFiveStarIndex;

  return (
    <div className="mb-4">
      <h3 className="font-semibold mb-2">Stats</h3>
      <ul className="list-disc pl-5 text-sm">
        <li>Total Pulls: {totalPulls}</li>
        <li>5★ Count: {fiveStarCount}</li>
        <li>4★ Count: {fourStarCount}</li>
        <li>Current 5★ Pity: {currentPity}</li>
      </ul>
    </div>
  );
};
