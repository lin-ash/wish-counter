import React, { useState } from "react";
import type { Wish } from "../types/wish";
import { supabase } from "../lib/supabase"; // make sure you have this configured

interface Props {
  onWishesImported: (wishes: Wish[]) => void;
}

export const WishImporter: React.FC<Props> = ({ onWishesImported }) => {
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);

        if (!json.list || !Array.isArray(json.list)) {
          throw new Error("Invalid format — no 'list' field found.");
        }

        const uid: string = json.info.uid;
        const info = {
          lang: json.info.lang,
          region_time_zone: json.info.region_time_zone,
        };

        // Map pulls to Wish[]
        const wishes: Wish[] = json.list.map((item: any) => ({
          id: item.id,
          name: item.name,
          type: item.item_type.toLowerCase() === "weapon" ? "weapon" : "character",
          rarity: parseInt(item.rank_type, 10),
          banner: mapBannerType(item.gacha_type),
          date: item.time,
        }));

        // Call your callback so local state still updates
        onWishesImported(wishes);

        // ----- SUPABASE STORAGE -----
        // Upsert user info
        const { error: userError } = await supabase.from("users").upsert({
          uid,
          lang: info.lang,
          region_time_zone: info.region_time_zone,
          last_upload: new Date().toISOString(),
        });
        if (userError) throw userError;

        // Upsert wishes
        const formatted = wishes.map((w) => ({
          id: w.id,
          uid,
          name: w.name,
          type: w.type,
          rarity: w.rarity,
          banner: w.banner,
          gacha_type: w.banner, // optional: keep banner type if you want
          time: w.time,
        }));

        const { error: wishError } = await supabase.from("wishes").upsert(formatted);
        if (wishError) throw wishError;

        setError(null);
        alert("Wishes uploaded successfully!");
      } catch (err) {
        console.error(err);
        setError("Failed to parse or upload JSON. Make sure it's a valid UIGF export file.");
      }
    };

    reader.readAsText(file);
  };

  // convert gacha_type to banner name
  const mapBannerType = (gachaType: string) => {
    switch (gachaType) {
      case "100":
        return "Standard Wish";
      case "200":
        return "Weapon Event Wish";
      case "301":
        return "Character Event Wish";
      case "400":
        return "Permanent Wish";
      case "302":
        return "Character Event Wish 2";
      default:
        return "Unknown Banner";
    }
  };

  return (
    <div className="p-4 border rounded-lg">
      <label className="block font-medium mb-2">Import UIGF Wish History (.json)</label>
      <input type="file" accept=".json" onChange={handleFileChange} />
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};
