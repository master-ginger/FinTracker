
import HistoryData from "../components/history";
import { getTransactionCategories } from "@/lib/queries/transaction-categories";
import { Suspense } from "react";
import { connection } from "next/server";

async function HistoryList() {
    await connection();
    const transactionData = await getTransactionCategories();

    return (
        <HistoryData trData ={transactionData}/>
    );
}

function TransactionFormSkeleton() {
  return (
    <div className="animate-pulse mx-auto w-full max-w-7xl px-4 py-6 md:px-8 md:py-10">
      {/* Segmented Tab Control Skeleton */}
      <div className="flex gap-2 mx-2 mt-2">
        <div className="flex gap-1 rounded-xl bg-gray-100 dark:bg-gray-800 p-1 w-fit">
          <div className="rounded-lg h-9 w-20 bg-white dark:bg-gray-700 shadow-sm" />
          <div className="rounded-lg h-9 w-16 bg-gray-200/70 dark:bg-gray-700/50" />
          <div className="rounded-lg h-9 w-24 bg-gray-200/70 dark:bg-gray-700/50" />
        </div>
      </div>

      {/* Transactions History Table Skeleton */}
      <div className="mt-5 mx-3 p-3 border rounded-md lg:max-w-1/2 max-w-full">
    
        <div className="p-1 pb-2 border-2 border-gray-200 dark:border-gray-700 mt-2">
          <div className="h-7 w-40 bg-gray-200 dark:bg-gray-700 rounded m-1" />
          <table className="mt-2 w-full">
            <thead>
              <tr className="border-b-2 border-gray-300 dark:border-gray-700">
                <th className="px-4 py-3 text-left">
                  <div className="h-5 w-12 bg-gray-200 dark:bg-gray-700 rounded" />
                </th>
                <th className="px-4 py-3 text-left">
                  <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
                </th>
                <th className="px-4 py-3 text-left">
                  <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, index) => (
                <tr
                  key={index}
                  className="border-b-2 border-gray-300 dark:border-gray-700"
                >
                  <td className="px-4 py-3">
                    <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function addExpense(){
    return (
        <Suspense fallback={<TransactionFormSkeleton/>}>
            <HistoryList />
        </Suspense>
    );
}
