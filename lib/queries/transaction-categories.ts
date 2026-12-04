import { sql } from "../db";

export async function getTransactionCategories(){
    const transaction_data = await sql`
        SELECT * FROM transaction_categories
    `;

    return transaction_data.map((row)=>({
        id:String(row.id),
        name:String(row.name),
        transaction_type:String(row.transaction_type)
    }));
}