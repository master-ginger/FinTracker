"use client"
import { PieChart as RechartsPieChart, Pie, Tooltip, Legend, ResponsiveContainer} from "recharts";

type piechartData = {
    category:string,
    sum: string
}

type piechartProps = {
    data:piechartData[];
}

const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884D8"
];

export default function PieChart({data}:piechartProps){
    
    const chartData = data.map((item,index)=>({
        ...item,
        sum: Number(item.sum),
        fill: COLORS[index % COLORS.length]
    }));

    return (
        <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                    <Pie
                        data={chartData}
                        dataKey="sum"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    />
                        <Tooltip></Tooltip>
                        <Legend/>
                    
                </RechartsPieChart>
            </ResponsiveContainer>
        </div>
    )
}