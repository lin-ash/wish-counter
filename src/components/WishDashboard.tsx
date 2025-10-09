import { useState } from "react";
import { UserSearch } from "./UserSearch";
import { supabase } from "../lib/supabase";

export const WishDashboard = () => {
  const [uid, setUid] = useState<string | null>(null);
  const [wishes, setWishes] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchUserData = async (uid: string) => {
    setUid(uid);
    setError(null);
    setWishes([]);
  
    // Fetch user to confirm they exist
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("*")
      .eq("uid", uid)
      .single();
  
    if (userError || !user) {
      setError("User not found.");
      console.error(userError);
      return;
    }
  
    // Fetch wishes for that user
    const { data: wishesData, error: wishesError } = await supabase
      .from("wishes")
      .select("*")
      .eq("uid", uid)
      .order("time", { ascending: false });
  
    if (wishesError) {
      setError("Failed to load wishes.");
      console.error(wishesError);
      return;
    }
  
    setWishes(wishesData || []);
  };
  

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Wish Dashboard</h1>

      <UserSearch onSearch={fetchUserData} />

      {error && <p className="text-red-600 mt-4">{error}</p>}

      {uid && wishes.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">
            Wish History for UID {uid}
          </h2>
          <table className="table-auto border-collapse border border-gray-300 w-full">
            <thead>
              <tr className="bg-gray-200">
                <th className="border px-2 py-1">Name</th>
                <th className="border px-2 py-1">Rarity</th>
                <th className="border px-2 py-1">Banner</th>
                <th className="border px-2 py-1">Date</th>
              </tr>
            </thead>
            <tbody>
              {wishes.map((wish) => (
                <tr key={wish.id}>
                  <td className="border px-2 py-1">{wish.name}</td>
                  <td className="border px-2 py-1">{wish.rarity}★</td>
                  <td className="border px-2 py-1">{wish.banner}</td>
                  <td className="border px-2 py-1">{wish.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
