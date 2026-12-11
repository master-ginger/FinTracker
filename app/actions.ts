"use server"

import { sql } from "@/lib/db";
import { cacheTag, cacheLife } from "next/cache";


export async function saveExpense(formData:FormData) {
    const category = formData.get('category');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`insert into expense (category, date, amount, note) values (${category},${date},${amount},${note})`;
}

export async function updateExpense(formData:FormData) {
    const id = formData.get('id');
    const category = formData.get('category');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`update expense set category=${category},date = ${date},amount= ${amount},note=${note} where id = ${id}`;
}

export async function deleteExpense(formData:FormData) {
    const id = formData.get('id')
    await sql`delete from expense where id = ${id}`;
}

export async function saveIncome(formData:FormData) {
    const source = formData.get('source');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`insert into income (source, date, amount, note) values (${source},${date},${amount},${note})`;
}

export async function updateIncome(formData:FormData) {
    const id = formData.get('id');
    const source = formData.get('source');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`update income set source=${source},date = ${date},amount= ${amount},note=${note} where id = ${id}`;
}

export async function deleteIncome(formData:FormData) {
    const id = formData.get('id')
    await sql`delete from income where id = ${id}`;
}

export async function saveInvestment(formData:FormData) {
    const type = formData.get('type');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`insert into investment (type, date, amount, note) values (${type},${date},${amount},${note})`;
}

export async function updateInvestment(formData:FormData) {
    const id = formData.get('id');
    const type = formData.get('type');
    const date = formData.get('date');
    const amount = formData.get('amount');
    const note = formData.get('note');

    await sql`update investment set type=${type},date = ${date},amount= ${amount},note=${note} where id = ${id}`;
}

export async function deleteInvestment(formData:FormData) {
    const id = formData.get('id')
    await sql`delete from investment where id = ${id}`;
}

type ExpenseRow = { id: number; date: string; amount: string; category: string; note: string };
type InvestmentRow = { id: number; date: string; amount: string; type: string; note: string };
type IncomeRow = { id: number; date: string; amount: string; source: string; note: string };

export async function fetchTableData(type: "expense",limit?:number,startDate?: string,endDate?: string): Promise<ExpenseRow[]>;
export async function fetchTableData(type: "investment",limit?:number,startDate?: string,endDate?: string): Promise<InvestmentRow[]>;
export async function fetchTableData(type: "income",limit?:number,startDate?: string,endDate?: string): Promise<IncomeRow[]>;
export async function fetchTableData(type: "expense" | "investment" | "income",limit?:number,startDate?: string,endDate?: string): Promise<(ExpenseRow | InvestmentRow | IncomeRow)[]>  {
    if(type.toLowerCase()=="expense"){
        const data = await sql`
                    select id, date::text as date, amount, category, note from expense 
                    where (${startDate ?? null}::date is null or date >=${startDate ?? null}::date)
                    and (${endDate ?? null}::date is null or date < ${endDate ?? null}::date + interval '1 day')
                    order by date DESC 
                    ${limit ? sql`LIMIT ${limit}` : sql``}`;

        return data.map((row) => ({
            id: Number(row.id), date: String(row.date), amount: String(row.amount),
            category: String(row.category), note: String(row.note ?? ""),
        }));
    }else if(type.toLowerCase()=="investment"){
        const data = await sql`
                    select id, date::text as date, amount, type, note from investment 
                    where (${startDate ?? null}::date is null or date >=${startDate ?? null}::date)
                    and (${endDate ?? null}::date is null or date < ${endDate ?? null}::date + interval '1 day')
                    order by date DESC 
                    ${limit ? sql`LIMIT ${limit}` : sql``}`;

        return data.map((row) => ({
            id: Number(row.id), date: String(row.date), amount: String(row.amount),
            type: String(row.type), note: String(row.note ?? ""),
        }));
    }else if(type.toLowerCase()=="income"){
        const data = await sql`
                    select id, date::text as date, amount, source, note from income 
                    where (${startDate ?? null}::date is null or date >=${startDate ?? null}::date)
                    and (${endDate ?? null}::date is null or date < ${endDate ?? null}::date + interval '1 day')
                    order by date DESC 
                    ${limit ? sql`LIMIT ${limit}` : sql``}`;

        return data.map((row) => ({
            id: Number(row.id), date: String(row.date), amount: String(row.amount),
            source: String(row.source), note: String(row.note ?? ""),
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
    }else if (type.toLowerCase()=='investment'){
        result = await sql`select sum(amount) from investment`;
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

export interface BarData {
    category: string;
    current_month: number;
    previous_month: number;
}

export async function getMonthlyBarData(selectedMonth: string):Promise<BarData[]> {
    "use cache"
    cacheLife({
        stale:60,
        revalidate:60,
        expire:300
    });
    cacheTag("financial-insights");
    console.log("fetching monthly data from Neon");

    const [year, month] = selectedMonth.split("-").map(Number);

    const currentStart = `${year}-${String(month).padStart(2, "0")}-01`;

    const previousDate = new Date(year, month - 2, 1);

    const previousStart =
        `${previousDate.getFullYear()}-${String(previousDate.getMonth() + 1).padStart(2, "0")}-01`;

    const nextMonth = new Date(year, month, 1);

    const currentEnd =
        `${nextMonth.getFullYear()}-${String(nextMonth.getMonth() + 1).padStart(2, "0")}-01`;

    const data = await sql`
        SELECT
            category,
            SUM(CASE
                WHEN date >= ${currentStart} AND date < ${currentEnd}
                THEN amount ELSE 0
            END) AS current_month,
            SUM(CASE
                WHEN date >= ${previousStart} AND date < ${currentStart}
                THEN amount ELSE 0
            END) AS previous_month
        FROM expense
        WHERE date >= ${previousStart}
          AND date < ${currentEnd}
        GROUP BY category
    `;

 
    return data.map(row=>({
        category:String(row.category),
        current_month:Number(row.current_month),
        previous_month:Number(row.previous_month)
    }));
}

export async function getPieChartData(){
    const categorywiseData = await sql`select category, SUM(amount) as sum from expense group by category`;
    const investmentData = await sql`select SUM(amount) as sum from investment`;
    return [
        ...categorywiseData.map((row) => ({
        category: String(row.category ?? ""),
        sum: Number(row.sum ?? 0),
    })),{
        category:'investment',
        sum:Number(investmentData[0]?.sum ?? 0)
    }
    ];
}

export async function AddTransactionCategoriesDB(formData:FormData) {
    const name = formData.get('name');
    const transaction_type = formData.get('transaction_type');

    await sql`insert into transaction_categories (name, transaction_type) values (${name},${transaction_type})`;
}

export async function DeleteTransactionCategoriesDB(formData:FormData) {
    const id = formData.get('id');
    const name = formData.get('name');
    const transaction_type = formData.get('transaction_type');

    await sql`delete from transaction_categories where id=${id}`;
}
