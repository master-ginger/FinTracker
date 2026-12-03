"use client"
import { useState } from "react";
import { AddTransactionCategoriesDB } from "../actions";

interface TRData  {
    id:string,
    name:string;
    transaction_type:string;
}

type Props = {
    initialData : TRData[];
}

export default function AddTransactionCategoryForm({initialData}:Props){
        
        // const [transactionData, setTransactionData] = useState<TRData[]>(initialData);

        const transactionData = initialData;

        return(
            <div>
                <div>Add Transaction Category</div>
                <form action={AddTransactionCategoriesDB}>
                        <div className="flex w-full my-2 p-2 border-[1px] shadow-md rounded-md"><label className="w-1/2">Name</label><input name="name" type="text" className="input-css"/></div>
                        <div className="flex w-full my-2 p-2 border-[1px] shadow-md rounded-md">
                                <label className="w-1/2">Transaction Type</label>
                                <select name="transaction_type" className="border  lg:w-[10%]" >
                                    <option className="text-black">Income</option>
                                    <option className="text-black">Expense</option>
                                    <option className="text-black">Investment</option>
                                </select>
                        </div>
                        <div >
                            <button 
                                className="my-2 border p-1 px-2 rounded-md bg-black text-white"
                                type="submit"
                            >Add Transaction Category</button>
                            <button type="reset" className="my-2 border mx-2 p-1 px-2 rounded-md bg-black text-white">Clear</button>
                        </div>
                        
                </form>
                <table>
                    <thead>
                        <tr>
                            <th className="px-4 py-3 text-left">Name</th>
                            <th className="px-4 py-3 text-left">Transaction Type</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactionData.map((item)=>{
                            return (
                                <tr key={item.id}>
                                    <td className="px-4 py-3">{item.name}</td>
                                    <td className="px-4 py-3">{item.transaction_type}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        );
}