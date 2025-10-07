// handles fetching wish data from URL
export interface ImportedWish {
    id: string;
    name: string;
    rank_type: string; // "5" or "4"
    time: string;
    gacha_type: string;
}

export async function fetchAllWishes(baseUrl: string, gachaType: string): 
    Promise<ImportedWish[]> 
{
    let all: ImportedWish[] = [];
    let endId = "0";

    while(true) {
        const url = `${baseUrl}&gacha_type=${gachaType}&page=1&size=20&end_id=${endId}`;
        const res = await fetch(url);
        const data = await res.json();

        if (!data.data || data.data.list.length === 0) break;

        all.push(...data.data.list)
        endId = data.data.list[data.data.list.length - 1].id;

        await new Promise(r => setTimeout(r, 300)); // avoid rate-limit
    }

    return all;
}