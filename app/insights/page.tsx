
import OverviewCard from "../components/insight-components/overview_card";
import { getSumForOverviewCards , getPieChartData, getMonthlyBarData} from "../actions";
import { Suspense } from "react";
import PieChart from "../components/insight-components/pie_chart";
import { connection } from "next/server";
import MonthlyBarChart from "../components/insight-components/monthly_bar_chart";


async function InsightsCard(){
    const expenseSum = await getSumForOverviewCards('Expense');
    const incomeSum = await getSumForOverviewCards('Income');
    const investmentSum = await getSumForOverviewCards('Investment');
    const savingsRate = await getSumForOverviewCards('Balance');

    return (
        <div className="p-2">
            {/* <div className="flex justify-end">
                <div><input name="start_date" type="date" placeholder="Start" ></input></div>
                <div><input name="end_date" type="date" placeholder="End"></input></div>
            </div> */}
            <div className="font-bold text-xl text-center mb-5">Dashboard</div>
            <div className="grid grid-cols-2 gap-2">
                <OverviewCard title="Income" value={incomeSum}></OverviewCard>
                <OverviewCard title="Expenses" value={expenseSum}></OverviewCard>
                <OverviewCard title="Investments" value={investmentSum}></OverviewCard>
                <OverviewCard title="Balance" value={savingsRate}></OverviewCard>
            </div>
        </div>
    )
}


async function InsightsContent(){
    await connection();
    const piechartData =  await getPieChartData();
    const barchartData =  await getMonthlyBarData('2026-12');
   
    return (
        <div className="mx-auto grid w-full max-w-7xl items-start gap-6 p-4 md:p-8 xl:grid-cols-[minmax(0,1.25fr)_minmax(20rem,0.75fr)]">
            <InsightsCard />
            <div className="text-lg font-bold text-center">Category-wise Expenses</div>
            <PieChart data={piechartData} />
            
            <div className="text-lg font-bold text-center">Monthly Comparison</div>
            <MonthlyBarChart barData={barchartData}/>
        </div>
    )
}

 function InsightsSkeleton() {
  return (
    <div className="animate-pulse">
      {/* InsightsCard Skeleton */}
      <div className="p-2">
        {/* Dashboard Title */}
        <div className="flex justify-center mb-5">
          <div className="h-7 w-28 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>

        {/* Row 1: Income & Expenses Cards */}
        <div className="grid grid-cols-2">
          <OverviewCardSkeleton />
          <OverviewCardSkeleton />
        </div>

        {/* Row 2: Investments & Balance Cards */}
        <div className="grid grid-cols-2">
          <OverviewCardSkeleton />
          <OverviewCardSkeleton />
        </div>
      </div>

      {/* PieChart Skeleton (matches w-full h-80 + outerRadius={100} + Legend) */}
      <div className="w-full h-80 flex flex-col items-center justify-center">
        {/* Circular Chart Placeholder (outerRadius=100 -> 200px diameter) */}
        <div className="w-[200px] h-[200px] rounded-full bg-gray-200 dark:bg-gray-700" />

        {/* Recharts Legend Placeholder */}
        <div className="flex flex-wrap justify-center gap-4 mt-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-xs bg-gray-300 dark:bg-gray-600" />
              <div className="h-3.5 w-14 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OverviewCardSkeleton() {
  return (
    <div className="p-2 m-1 border border-gray-300 dark:border-gray-700 rounded-md flex flex-col items-center">
      {/* Card Title (text-base font-bold) */}
      <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded mb-1" />
      {/* Card Value (text-2xl) */}
      <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
    </div>
  );
}

export default function Insights(){
    return (
        <Suspense fallback={<InsightsSkeleton/>}>
            <InsightsContent />
          
        </Suspense>
    );
}
