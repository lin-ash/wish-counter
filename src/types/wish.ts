export interface WishInfo {
  uuid: string;
  lang: string;
  region_time_zone: number;
}

export interface Wish {
  id: string; 
  uid: string;
  name: string;   
  type: string;
  rarity: number;
  banner: string;
  gacha_type: string;
  time: string;    
}

export interface BannerStats {
  totalPulls: number;
  fiveStarCount: number;
  fourStarCount: number;
  currentPity: number; 
}