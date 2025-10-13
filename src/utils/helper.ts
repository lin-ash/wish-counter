import type { Wish } from "../types/wish";

export const calculatePityFor5Star = (wishes: Wish[]) => {
    const results =[];
    let pity = 0;

    for (const wish of wishes.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())) {
        pity++;
        if (wish.rarity == 5) {
            results.push({
                name: wish.name,
                pulls: pity,
                date: wish.time,
            });
            pity = 0;
        }
    }

    return results;
}