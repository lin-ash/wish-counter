import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type { Wish } from "../types/wish";

interface StatsChartProps {
    wishes: Wish[];
}

const COLORS = ["#66A3FF", "#C266FF", "#FFA500"]; // blue (3★), purple (4★), gold (5★)

export const StatsChart: React.FC<StatsChartProps> = ({ wishes }) => {
    const data = [
        { name: "3★", value: wishes.filter(w => w.rarity === 3).length },
        { name: "4★", value: wishes.filter(w => w.rarity === 4).length },
        { name: "5★", value: wishes.filter(w => w.rarity === 5).length },
    ];

    const total = data.reduce((sum, d) => sum + d.value, 0);
    if (total === 0) return <p className="text-center text-gray-500">No data yet</p>

    return(
        <div className="w-full h-64">
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}