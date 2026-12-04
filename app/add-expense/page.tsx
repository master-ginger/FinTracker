

import { fetchTableData} from "../actions";
import AddExpenseForm from "../components/insight-components/add_expense_form";
import { Suspense } from "react";
import { connection } from "next/server";

async function ExpenseForm() {
    await connection();
    const expenseData = await fetchTableData("expense");
    const investmentData = await fetchTableData("investment");

    return (
        <AddExpenseForm eData={expenseData} iData={investmentData} />
    );
}

export default function addExpense(){
    return (
        <Suspense fallback={<div>Loading transactions...</div>}>
            <ExpenseForm />
        </Suspense>
    );
}
