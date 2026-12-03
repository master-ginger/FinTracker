

import { saveExpense ,saveIncome, saveInvestment, fetchTableData} from "../actions";
import AddExpenseForm from "../components/insight-components/add_expense_form";

export default async function addExpense(){

    const expenseData = await fetchTableData("expense");
    const investmentData = await fetchTableData("investment");

    
    return (
        <>
           <AddExpenseForm eData={expenseData} iData={investmentData}/>
        </>
    );
}