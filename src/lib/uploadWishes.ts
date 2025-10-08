import { supabase } from "@/lib/supabase";
import type { Wish, WishInfo } from "@/types/wish";

export async function uploadWishes(uid: string, info: WishInfo, wishes: Wish[]) {
    const { error: userError } = await supabase.from("users").upsert({
        uid,
        lang: info.lang,
        region_time_zone: info.region_time_zone,
        last_upload: new Date().toISOString,
    });

    if (userError) throw userError;

    const formatted = wishes.map((w) => ({
        id: w.id,
        uid,
        name: w.name,
        type: w.type,
        rarity: w.rarity,
        banner: w.banner,
        gacha_type: w.gacha_type,
        time: new Date(w.time).toISOString(),
    }));

    const { error: wishError } = await supabase.from("wishes").upsert(formatted);

    if (wishError) throw wishError;
}
