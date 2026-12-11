import ExcelJS from "exceljs";
import { sql } from "@/lib/db";
import { start } from "repl";

type transactionRow = {
    date:string;
    amount: number;
    detail:string | null;
    note:string | null;
}

type Transaction = {
    date:string;
    type:"Income"|"Expense"|"Investment";
    detail:string;
    amount:number;
    note:string
}

function isValidDate(value: string | null): value is string {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

export async function GET(request:Request){
    try{
        const {searchParams} = new URL(request.url);
        const startDate = searchParams.get('startDate');
        const endDate = searchParams.get('endDate');

          // Validate dates
        if (
            !isValidDate(startDate) ||
            !isValidDate(endDate) ||
            startDate > endDate
        ) {
            return Response.json(
                { error: "Invalid date range" },
                { status: 400 }
            );
        }

        const [expense,incomes,investments] = await Promise.all([
            sql`
                select date,amount,category as detail,note from expense where date>=${startDate}::date and date<= (${endDate}::date + interval '1 day')
            `,
            sql`
                select date,amount,source as detail,note from income where date>=${startDate}::date and date<= (${endDate}::date + interval '1 day')
            `,
            sql`
                select date,amount,type as detail,note from investment where date>=${startDate}::date and date<= (${endDate}::date + interval '1 day')
            `,
        ]);

        const transaction:Transaction[] = [
            ...(expense as transactionRow[]).map(row=>({
                ...row,
                type:"Expense" as const
            })),
            ...(incomes as transactionRow[]).map(row=>({
                ...row,
                type:"Income" as const
            })),
            ...(investments as transactionRow[]).map(row=>({
                ...row,
                type:"Investment" as const
            }))
        ].map(row=>({
            date:String(row.date).slice(0,10),
            type:row.type,
            detail:String(row.detail ?? ""),
            amount: Number(row.amount),
            note:String(row.note ?? "")
        }))

        transaction.sort((a,b)=>
            b.date.localeCompare(a.date)
        );

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Transactions");

        worksheet.columns=[
            {header:"Date",key:"date",width:18},
            {header:"Type",key:"type",width:18},
            {header:"Category/Source",key:"detail",width:25},
            {header:"Amount",key:"amount",width:18},
            {header:"Note",key:"note",width:35}
        ]

        const header = worksheet.getRow(1);
        header.font = {bold:true,color:{argb:"fffffff"}}

        header.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF1F2937" }
        };

        transaction.forEach(transaction=>{
            const row = worksheet.addRow({
                ...transaction,
                date: new Date(`${transaction.date}T00:00:00`)
            });
            let color="FFFEE2E2";

            if (transaction.type === "Income") {
                color = "FFDCFCE7"; // Income: light green
            } else if (transaction.type === "Investment") {
                color = "FFDBEAFE"; // Investment: light blue
            }

            row.eachCell(cell=>{
                cell.fill = {
                    type:"pattern",
                    pattern:"solid",
                    fgColor:{argb:color}
                };
            });
            row.getCell(1).numFmt = "dd-mmm-yyyy";
            row.getCell(4).numFmt = "#,##0.00";
        });

        worksheet.autoFilter = "A1:E1";
        worksheet.views = [{ state: "frozen", ySplit: 1 }];

        const buffer = await workbook.xlsx.writeBuffer();
        
        return new Response(new Uint8Array(buffer),{
            headers:{
                "Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "Content-Disposition":`attachment; filename="transactions_${startDate}_to_${endDate}.xlsx"`
            }
        })
        
    }catch(error){
        console.error("excel export error: ",error);

        return Response.json(
            {error:"Unable to generate excel file"},
            {
                status:500
            }
        )
    }
}