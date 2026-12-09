"use client"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import MonthlyFilter from '../monthly_filter';
import { useState } from 'react';

let chartData:barData[];

const SimpleBarChart = ({data}:{data:barData[]}) => {

  return (
    <BarChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <XAxis dataKey="category" />
      <YAxis  width="auto" />
      <Tooltip />
      <Legend />
      <Bar dataKey="current_month" fill="#2563eb" name="Current Month" radius={[10, 10, 0, 0]} />
      <Bar dataKey="previous_month"  fill="#f97316" name="Previous Month" radius={[10, 10, 0, 0]} />
    </BarChart>
  );
};

interface barData {
    category: String,
    current_month:Number,
    previous_month:Number
}

type Props = {
    barData:barData[]
}



export default function MonthlyBarChart(props:Props){
    const [chartData, setChartData] = useState<barData[]>(props.barData);

    return (
        <div className="w-full h-80">
            <MonthlyFilter onDataChange={setChartData}/>
            <SimpleBarChart data={chartData}/>
        </div>
    )
}