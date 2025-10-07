export interface Wish {
  id: string; 
  name: string;       
  type: "character" | "weapon";
  rarity: 3 | 4 | 5;
  banner: string; 
  date: string; 
}

export interface BannerStats {
  totalPulls: number;
  fiveStarCount: number;
  fourStarCount: number;
  currentPity: number; 
}