"use server"

import { sql } from "@/lib/db";

export async function saveExpense(formData:FormData) {
    const category = formData.get('category');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`insert into expense (category, date, amount, note) values (${category},${date},${amount},${note})`;
}

export async function saveIncome(formData:FormData) {
    const source = formData.get('source');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`insert into income (source, date, amount, note) values (${source},${date},${amount},${note})`;
}

export async function saveInvestment(formData:FormData) {
    const type = formData.get('type');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`insert into expense (type, date, amount, note) values (${type},${date},${amount},${note})`;
}


type ExpenseRow = { id: number; date: string; amount: string; category: string; note: string };
type InvestmentRow = { id: number; date: string; amount: string; type: string; note: string };

export async function fetchTableData(type: "expense"): Promise<ExpenseRow[]>;
export async function fetchTableData(type: "investment"): Promise<InvestmentRow[]>;
export async function fetchTableData(type: string): Promise<(ExpenseRow | InvestmentRow)[]>;
export async function fetchTableData(type:string): Promise<(ExpenseRow | InvestmentRow)[]> {
    if(type.toLowerCase()=="expense"){
        const top5Expense = await sql`select * from expense order by date DESC limit 5`;
        return top5Expense.map((row) => ({
            id: Number(row.id), date: String(row.date), amount: String(row.amount),
            category: String(row.category), note: String(row.note ?? ""),
        }));
    }else if(type.toLowerCase()=="investment"){
        const top5Investments = await sql`select * from investment order by date DESC limit 5`;
        return top5Investments.map((row) => ({
            id: Number(row.id), date: String(row.date), amount: String(row.amount),
            type: String(row.type), note: String(row.note ?? ""),
        }));
    }
    return [];
}

export async function getSumForOverviewCards(type:string){
    let result;
    if (type.toLowerCase()=='expense'){
        result = await sql`select sum(amount) from expense`;
    }else if (type.toLowerCase()=='income'){
        result = await sql`select sum(amount) from income`;
    }else if (type.toLowerCase()=="balance"){
        let income = await sql`select sum(amount) from income`;
        let expense = await sql`select sum(amount) from expense`;
        let investment = await sql`select sum(amount) from investment`;
        result = Number(income[0].sum ?? 0) - Number(expense[0].sum ?? 0) - Number(investment[0].sum ?? 0);
        return result;
    }
    // else if (type.toLowerCase()=='savings rate'){
    //     let income = await sql`select sum(amount) from income`;
    //     let expense = await sql`select sum(amount) from expense`;
    //     result = ((Number(income[0].sum ?? 0) - Number(expense[0].sum ?? 0))/Number(income[0].sum ?? 0)) * 100;
    //     return result.toFixed(2);
    // }

    return Number(result?.[0]?.sum ?? 0)

}

export async function getBarChartData(){
    
}

export async function getPieChartData(){
    const categorywiseData = await sql`select category, SUM(amount) as sum from expense group by category`;
    return categorywiseData.map((row) => ({
        category: String(row.category ?? ""),
        sum: Number(row.sum ?? 0),
    }));
}

export async function AddTransactionCategoriesDB(formData:FormData) {
    const name = formData.get('name');
    const transaction_type = formData.get('transaction_type');

    await sql`insert into transaction_categories (name, transaction_type) values (${name},${transaction_type})`;
}

export async function getTransactionCategories() {
    const transaction_data = await sql`select * from transaction_categories`;
    return transaction_data.map((row) => ({
        id: String(row.id),
        name: String(row.name),
        transaction_type: String(row.transaction_type),
    }));
}
