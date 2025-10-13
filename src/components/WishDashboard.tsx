import { useState } from "react";
import { UserSearch } from "./UserSearch";
import { supabase } from "../lib/supabase";
import { calculatePityFor5Star } from "../utils/helper";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export const WishDashboard = () => {
  const [uid, setUid] = useState<string | null>(null);
  const [wishes, setWishes] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchUserData = async (uid: string) => {
    setUid(uid);
    setError(null);
    setWishes([]);
  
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
  
  const pieData = [
    { name: "5★", value: wishes.filter((w) => w.rarity === 5).length },
    { name: "4★", value: wishes.filter((w) => w.rarity === 4).length },
    { name: "3★", value: wishes.filter((w) => w.rarity === 3).length },
  ]

  const COLORS = ["#FFA500", "#C266FF", "#66A3FF"]; // 5★, 4★, 3★
  const pityData = calculatePityFor5Star(wishes);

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

          {/* Pie Chart */}
          <div className="h-64 w-full">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Pity */}
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2 text-lg">5★ Pity Analysis</h3>
            <ul className="list-disc ml-5">
              {pityData.map((p, i) => (
                <li key={i}>
                  <strong>{p.name}</strong> — pulled after{" "}
                  <span className="text-blue-600">{p.pulls} pulls</span> on{" "}
                  <span className="text-gray-600">{p.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
