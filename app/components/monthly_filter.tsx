"use client";

import { useState } from "react";
import { getMonthlyBarData } from "@/app/actions";


interface BarData {
    category: string;
    current_month: number;
    previous_month: number;
}

type Props = {
    onDataChange: (data: BarData[]) => void;
};

export default function MonthlyFilter({ onDataChange }:Props) {
    const [selectedMonth, setSelectedMonth] = useState("2026-11");

    async function applyFilters() {
        const data = await getMonthlyBarData(selectedMonth);
        onDataChange(data);
    }

    return (
        <div>
            <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
            />

            <button onClick={applyFilters}>
                Apply
            </button>
        </div>
    );
}