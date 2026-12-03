
import OverviewCard from "../components/insight-components/overview_card";
import { getSumForOverviewCards , getPieChartData} from "../actions";
import { Suspense } from "react";
import PieChart from "../components/insight-components/pie_chart";


async function InsightsCard(){
    const expenseSum = await getSumForOverviewCards('Expense');
    const incomeSum = await getSumForOverviewCards('Income');
    const savingsRate = await getSumForOverviewCards('Balance');

    return (
        <div className="p-2">
            {/* <div className="flex justify-end">
                <div><input name="start_date" type="date" placeholder="Start" ></input></div>
                <div><input name="end_date" type="date" placeholder="End"></input></div>
            </div> */}
            <div className="font-bold text-xl text-center mb-5">Dashboard</div>
            <div className="grid grid-cols-2">
                <OverviewCard title="Income" value={incomeSum}></OverviewCard>
                <OverviewCard title="Expenses" value={expenseSum}></OverviewCard>
            </div>
            <div className="grid grid-cols-2">
                <OverviewCard title="Investments" value={expenseSum}></OverviewCard>
                <OverviewCard title="Balance" value={savingsRate}></OverviewCard>
            </div>
        </div>
    )
}

export default async function Insights(){
    const piechartData =  await getPieChartData();
    console.log("piechartdata: ",piechartData)
    return (
        <div>
            <Suspense>
                <InsightsCard></InsightsCard>
                <PieChart data={piechartData}></PieChart>
            </Suspense>
        </div>
    )
}