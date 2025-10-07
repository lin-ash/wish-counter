import React, { useState } from "react";
import type { Wish } from "../types";

interface Props {
  onWishesImported: (wishes: Wish[]) => void;
}

export const WishImporter: React.FC<Props> = ({ onWishesImported }) => {
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);

        // UIGF v3 format check
        if (!json.list || !Array.isArray(json.list)) {
          throw new Error("Invalid format — no 'list' field found.");
        }

        const wishes: Wish[] = json.list.map((item: any) => ({
          id: item.id,
          name: item.name,
          type: item.item_type.toLowerCase() === "weapon" ? "weapon" : "character",
          rarity: parseInt(item.rank_type),
          banner: mapBannerType(item.gacha_type),
          date: item.time,
        }));

        onWishesImported(wishes);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to parse JSON. Make sure it's a valid UIGF export file.");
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
  }

  return (
    <div className="p-4 border rounded-lg">
      <input type="file" accept=".json" onChange={handleFileChange} />
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};
