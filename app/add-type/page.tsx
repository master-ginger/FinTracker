import { getTransactionCategories } from "@/lib/queries/transaction-categories";
import AddTransactionCategoryForm from "../components/add_transaction_form";
import { Suspense } from "react";
import { connection } from "next/server";

async function TransactionCategories() {
    await connection();
    const transactionData = await getTransactionCategories();

    return (
        <AddTransactionCategoryForm initialData={transactionData} />
    );
}

function AddTransactionCategorySkeleton() {
  return (
    <div className="animate-pulse mx-auto w-full max-w-4xl px-4 py-6 md:px-8 md:py-10">
      {/* Title Skeleton */}
      <div className="h-6 w-48 bg-gray-200 dark:bg-gray-700 rounded mb-2" />

      {/* Form Skeleton */}
      <div>
        {/* Name Input Row */}
        <div className="flex items-center w-full my-2 p-2 border-[1px] shadow-md rounded-md">
          <div className="w-1/2">
            <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
          <div className="h-7 w-48 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>

        {/* Transaction Type Select Row */}
        <div className="flex items-center w-full my-2 p-2 border-[1px] shadow-md rounded-md">
          <div className="w-1/2">
            <div className="h-5 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
          <div className="h-7 w-24 lg:w-[10%] bg-gray-200 dark:bg-gray-700 rounded" />
        </div>

        {/* Action Buttons */}
        <div className="flex">
          <div className="my-2 h-8 w-44 rounded-md bg-gray-300 dark:bg-gray-600" />
          <div className="my-2 mx-2 h-8 w-16 rounded-md bg-gray-300 dark:bg-gray-600" />
        </div>
      </div>

      {/* Table Skeleton */}
      <table>
        <thead>
          <tr>
            <th className="px-4 py-3 text-left">
              <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
            </th>
            <th className="px-4 py-3 text-left">
              <div className="h-5 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Generate 5 placeholder rows */}
          {Array.from({ length: 5 }).map((_, index) => (
            <tr key={index}>
              <td className="px-4 py-3">
                <div className="h-5 w-28 bg-gray-200 dark:bg-gray-700 rounded" />
              </td>
              <td className="px-4 py-3">
                <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AddTransactionCategory(){
    return (
        <Suspense fallback={<AddTransactionCategorySkeleton/>}>
            <TransactionCategories />
        </Suspense>
    );
}
