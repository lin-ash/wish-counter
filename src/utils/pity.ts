// src/utils/pity.ts
import type { Wish, BannerStats } from "../types/wish";

export const calculatePity = (wishes: Wish[]): BannerStats => {
  let totalPulls = wishes.length;
  let fiveStarCount = wishes.filter(w => w.rarity === 5).length;
  let fourStarCount = wishes.filter(w => w.rarity === 4).length;

  // Pity = pulls since last 5★
  let lastFiveStarIndex = wishes
    .map((w, idx) => ({ w, idx }))
    .filter(({ w }) => w.rarity === 5)
    .map(({ idx }) => idx)
    .pop();

  let currentPity = lastFiveStarIndex !== undefined ? totalPulls - lastFiveStarIndex - 1 : totalPulls;

  return {
    totalPulls,
    fiveStarCount,
    fourStarCount,
    currentPity,
  };
};
