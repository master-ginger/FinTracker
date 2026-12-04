"use client"
import { useState } from "react";
import { AddTransactionCategoriesDB } from "../actions";
import { Edit } from "lucide-react";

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
        const [isOpen,setIsOpen] = useState(false);
        const transactionData = initialData;

        return(
            <div className="mx-auto w-full max-w-4xl px-4 py-6 md:px-8 md:py-10">
                <h1 className="mb-6 text-2xl font-bold md:text-3xl">Add Transaction Category</h1>
                <form action={AddTransactionCategoriesDB} className="rounded-2xl border bg-white p-4 shadow-sm md:p-6">
                        <div className="my-3 grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center"><label htmlFor="category-name">Name</label><input id="category-name" name="name" type="text" className="input-css"/></div>
                        <div className="my-3 grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center">
                                <label htmlFor="transaction-type">Transaction Type</label>
                                <select id="transaction-type" name="transaction_type" className="input-css sm:max-w-xs" >
                                    <option className="text-black">Income</option>
                                    <option className="text-black">Expense</option>
                                    <option className="text-black">Investment</option>
                                </select>
                        </div>
                        <div >
                            <button 
                                className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                type="submit"
                            >Add Transaction Category</button>
                            <button type="reset" className="my-2 mx-2 rounded-md border px-4 py-2">Clear</button>
                        </div>
                        
                </form>
                <div className="mt-8 overflow-x-auto rounded-2xl border bg-white shadow-sm">
                <table className="w-full min-w-[32rem]">
                    <thead>
                        <tr>
                            <th className="px-4 py-3 text-left">Name</th>
                            <th className="px-4 py-3 text-left">Transaction Type</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactionData.map((item)=>{
                            return (
                                <tr key={item.id}>
                                    <td className="px-4 py-3">{item.name}</td>
                                    <td className="px-4 py-3">{item.transaction_type}</td>
                                    <td onClick={()=>setIsOpen(true)}><Edit/></td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                </div>
                {isOpen && (
                    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm" onClick={()=>setIsOpen(false)}>
                        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl" onClick={(e)=>e.stopPropagation()}>
                             {/* <form action={AddTransactionCategoriesDB} className="rounded-2xl border bg-white p-4 shadow-sm md:p-6">
                                    <div className="my-3 grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center"><label htmlFor="category-name">Name</label><input id="category-name" name="name" type="text" className="input-css"/></div>
                                    <div className="my-3 grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center">
                                            <label htmlFor="transaction-type">Transaction Type</label>
                                            <select id="transaction-type" name="transaction_type" className="input-css sm:max-w-xs" >
                                                <option className="text-black">Income</option>
                                                <option className="text-black">Expense</option>
                                                <option className="text-black">Investment</option>
                                            </select>
                                    </div>
                                    <div >
                                        <button 
                                            className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                            type="submit"
                                        >Add Transaction Category</button>
                                        <button type="reset" className="my-2 mx-2 rounded-md border px-4 py-2">Clear</button>
                                    </div>
                                    
                            </form> */}
                            <div>Are you sure you want t</div>
                        </div>
                    </div>
                )}
                
            </div>
        );
}
