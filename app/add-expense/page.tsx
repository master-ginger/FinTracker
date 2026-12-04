

import { fetchTableData} from "../actions";
import AddExpenseForm from "../components/insight-components/add_expense_form";
import { getTransactionCategories } from "@/lib/queries/transaction-categories";
import { Suspense } from "react";
import { connection } from "next/server";

async function ExpenseForm() {
    await connection();
    const expenseData = await fetchTableData("expense");
    const investmentData = await fetchTableData("investment");
    const categories = await getTransactionCategories();

    const expenseCategories = categories.filter((category)=>category.transaction_type=='Expense');
    const incomeCategories = categories.filter((category)=>category.transaction_type=='Income');
    const investmentCategories = categories.filter((category)=>category.transaction_type=='Investment');

    return (
        <AddExpenseForm 
            eData={expenseData} 
            iData={investmentData}
            expenseCategories={expenseCategories}
            incomeCategories={incomeCategories}
            investmentCategories={investmentCategories} 
        />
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

      {/* Form Card Skeleton */}
      <div className="mt-5 mx-3 p-3 border-[1px] rounded-md lg:max-w-1/2 max-w-full">
        {/* Form Title */}
        <div className="h-6 w-40 bg-gray-200 dark:bg-gray-700 rounded my-2" />

        {/* Form Fields */}
        <div>
          {/* Enter Amount Box */}
          <div className="w-full my-3 border-[1px] shadow-md p-2 py-4 rounded-md flex flex-col items-center">
            <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
            <div className="h-9 w-1/2 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>

          {/* Category / Source / Type Row */}
          <div className="flex items-center w-full my-2 p-2 border-[1px] shadow-md rounded-md">
            <div className="w-1/2">
              <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
            <div className="h-7 w-24 lg:w-[15%] bg-gray-200 dark:bg-gray-700 rounded" />
          </div>

          {/* Date Row */}
          <div className="flex items-center w-full my-2 p-2 border-[1px] shadow-md rounded-md">
            <div className="w-1/2">
              <div className="h-5 w-12 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
            <div className="h-7 w-36 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>

          {/* Note Row (Stacked layout matching your Note div) */}
          <div className="w-full my-2 p-2 border-[1px] shadow-md rounded-md">
            <div className="w-1/2 mb-1">
              <div className="h-5 w-12 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
            <div className="h-7 w-full bg-gray-200 dark:bg-gray-700 rounded" />
          </div>

          {/* Action Buttons */}
          <div className="flex">
            <div className="my-2 h-8 w-28 rounded-md bg-gray-300 dark:bg-gray-600" />
            <div className="my-2 mx-2 h-8 w-16 rounded-md bg-gray-300 dark:bg-gray-600" />
          </div>
        </div>

        {/* Last 5 Transactions Table Skeleton */}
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
            <ExpenseForm />
        </Suspense>
    );
}
