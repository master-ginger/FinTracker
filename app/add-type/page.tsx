import { getTransactionCategories } from "../actions";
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

export default function AddTransactionCategory(){
    return (
        <Suspense fallback={<div>Loading categories...</div>}>
            <TransactionCategories />
        </Suspense>
    );
}
