"use client"
import { useState } from "react";
import { saveExpense,saveIncome,saveInvestment } from "@/app/actions";

interface Expense {
    id: number;
    date: string;
    amount: string;
    category: string;
    note: string;
}

interface Investment {
    id: number;
    date: string;
    amount: string;
    type: string;
    note: string;
}

type Props = {
    eData: Expense[];
    iData: Investment[];
}

export default function AddExpenseForm({eData,iData}:Props){
    const [selectedType, setSelectedType] = useState('Expense');
    const expenseData = eData;
    const investmentData = iData;

    return (
        <div>
             <div className="flex gap-2 mx-2 mt-2">
            
                            <div className="flex gap-1 rounded-xl bg-gray-100 p-1 w-fit">
                                {["Expense", "Income", "Investment"].map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setSelectedType(type)}
                                        className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                                            selectedType === type
                                                ? "bg-white text-black shadow-sm"
                                                : "text-gray-500 hover:text-gray-800"
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
            
                            
                        </div>
                    
                        {selectedType=='Expense' && (<div id="expense-form" className=" mt-5 mx-3 p-3 border-[1px] rounded-md lg:max-w-1/2 max-w-full">
                            <div className="font-bold my-2">Add your expense</div>
                                <form action={saveExpense}>
            
                                    <div className=" w-full my-3 border-[1px] shadow-md p-2 py-4 rounded-md">
                                        <div className="text-center font-light">Enter Amount</div>
                                        <div className="flex justify-center"><div className="text-3xl">₹</div><input name="amount" type="number" step="0.01" placeholder="0.00" className="w-1/2 text-3xl text-center font-bold border-b-[1px] border-gray-300"/>
                                    </div></div>
            
                                    <div className="flex w-full my-2 p-2 border-[1px] shadow-md rounded-md">
                                        <label className="w-1/2">Category</label>
                                        <select name="category" className="border  lg:w-[10%]" >
                                            <option className="text-black">Food</option>
                                            <option className="text-black">Travel</option>
                                            <option className="text-black">Home</option>
                                            <option className="text-black">Rent</option>
                                            <option className="text-black">Clothes</option>
                                            <option className="text-black">Other</option>
                                        </select>
                                    </div>
                                
                                    
                                    <div className="flex w-full my-2 p-2 border-[1px] shadow-md rounded-md"><label className="w-1/2">Date</label><input name="date" type="date" className="input-css"/></div>
                                    <div className=" w-full my-2 p-2 border-[1px] shadow-md rounded-md"><div className="w-1/2">Note</div><input name="note" type="text" className=""/></div>
                                    <button 
                                        className="my-2 border p-1 px-2 rounded-md bg-black text-white"
                                        type="submit"
                                    >Add Expense</button>
                                    <button type="reset" className="my-2 border mx-2 p-1 px-2 rounded-md bg-black text-white">Clear</button>
            
                                </form>
                                <div className="p-1 pb-2 border-2 border-gray-200">
                                    <div className="text-xl font-bold">Last 5 Expenses</div>
                                    <table className="mt-2">
                                        <thead> 
                                            <tr className="border-b-2 border-gray-300">
                                                <th className="px-4 py-3 text-left">Date</th>
                                                <th className="px-4 py-3 text-left">Amount</th>
                                                <th className="px-4 py-3 text-left">Category</th>
                                            </tr>
                                        </thead>
                                    <tbody>
                                        {expenseData.map((expense)=>{
                                            return (<tr className="border-b-2 border-gray-300" key={expense.id}>
                                                <td className="px-4 py-3">
                                                    {new Date(expense.date).toLocaleDateString("en-IN", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    })}
                                                </td>
                                                <td className="px-4 py-3">{expense.amount}</td>
                                                <td className="px-4 py-3">{expense.category}</td>
                                            </tr>)
                                        })}
                                    </tbody>
            
                                    </table>
                                </div>
                                
                            </div>
                    
                        )}
            
                        {selectedType=='Income' && (<div id="income-form" className=" mt-5 mx-3 p-3 border-[1px] rounded-md lg:max-w-1/2 max-w-full">
                            <div className="font-bold my-2">Add your Income</div>
                                <form action={saveIncome}>
            
                                    <div className=" w-full my-3 border-[1px] shadow-md p-2 py-4 rounded-md">
                                        <div className="text-center font-light">Enter Amount</div>
                                        <div className="flex justify-center"><div className="text-3xl">₹</div><input name="amount" type="number" step="0.01" placeholder="0.00" className="w-1/2 text-3xl text-center font-bold border-b-[1px] border-gray-300"/>
                                    </div></div>
            
                                    <div className="flex w-full my-2 p-2 border-[1px] shadow-md rounded-md">
                                        <label className="w-1/2">Source</label>
                                        <select name="category" className="border  lg:w-[10%]" >
                                            <option className="text-black">Salary</option>
                                            <option className="text-black">Side Hustle</option>
                                            <option className="text-black">Returns</option>
                                            <option className="text-black">Bonus</option>
                                            <option className="text-black">Other</option>
                                        </select>
                                    </div>
                                
                                    
                                    <div className="flex w-full my-2 p-2 border-[1px] shadow-md rounded-md"><label className="w-1/2">Date</label><input name="date" type="date" className="input-css"/></div>
                                    <div className=" w-full my-2 p-2 border-[1px] shadow-md rounded-md"><div className="w-1/2">Note</div><input name="note" type="text" className=""/></div>
                                    <button 
                                        className="my-2 border p-1 px-2 rounded-md bg-black text-white"
                                        type="submit"
                                    >Add Income</button>
                                    <button type="reset" className="my-2 border mx-2 p-1 px-2 rounded-md bg-black text-white">Clear</button>
            
                                </form>
                               
                                
                            </div>
                    
                        )}
                        
                        {/* {selectedType == "Income" && ( <div id="income-form" className=" mt-5 mx-3 p-3 border-[1px] rounded-md lg:max-w-1/2 max-w-full ">
                            <div className="font-bold my-2">Add your income</div>
                                <form action={saveIncome}>
                                <div className="flex w-full my-2 ">
                                    <label className="w-1/2">Source</label>
                                    <select name='source' className="border  lg:w-[10%]"  >
                                        <option className="text-black">Salary</option>
                                        <option className="text-black">Side Hustle</option>
                                        <option className="text-black">Returns</option>
                                        <option className="text-black">Bonus</option>
                                        <option className="text-black">Other</option>
                                    </select>
                                </div>
                                
                                <div className="flex w-full my-2"><label className="w-1/2">Amount:</label><input name="amount" type="number" className="input-css"/></div>
                                <div className="flex w-full my-2"><label className="w-1/2">Date:</label><input name="date" type="date" className="input-css"/></div>
                                <div className="flex w-full my-2"><label className="w-1/2">Note:</label><input name="note" type="text" className="input-css"/></div>
                                <button type="submit" className="border  p-1 px-2 rounded-md ">Add Income</button>
                                <button type="reset" className="border mx-2 p-1 px-2 rounded-md ">Clear</button>
                                </form>
                            </div>
                        )} */}
            
                       {selectedType=='Investment' && (<div id="investment-form" className=" mt-5 mx-3 p-3 border-[1px] rounded-md lg:max-w-1/2 max-w-full">
                            <div className="font-bold my-2">Add your Investment</div>
                                <form action={saveInvestment}>
            
                                    <div className=" w-full my-3 border shadow-md p-2 py-4 rounded-md">
                                        <div className="text-center font-light">Enter Amount</div>
                                        <div className="flex justify-center"><div className="text-3xl">₹</div><input name="amount" type="number" step="0.01" placeholder="0.00" className="w-1/2 text-3xl text-center font-bold border-b-[1px] border-gray-300"/>
                                    </div></div>
            
                                    <div className="flex w-full my-2 p-2 border shadow-md rounded-md">
                                        <label className="w-1/2">Type</label>
                                        <select name="category" className="border  lg:w-[10%]" >
                                            <option className="text-black">Mutual Funds</option>
                                            <option className="text-black">RD</option>
                                            <option className="text-black">FD</option>
                                            <option className="text-black">Bonds</option>
                                            <option className="text-black">Stocks</option>
                                            <option className="text-black">Other</option>
                                        </select>
                                    </div>
                                
                                    
                                    <div className="flex w-full my-2 p-2 border shadow-md rounded-md"><label className="w-1/2">Date</label><input name="date" type="date" className="input-css"/></div>
                                    <div className=" w-full my-2 p-2 border shadow-md rounded-md"><div className="w-1/2">Note</div><input name="note" type="text" className=""/></div>
                                    <button 
                                        className="my-2 border p-1 px-2 rounded-md bg-black text-white"
                                        type="submit"
                                    >Add Investment</button>
                                    <button type="reset" className="my-2 border mx-2 p-1 px-2 rounded-md bg-black text-white">Clear</button>
            
                                </form>
                                <div className="p-1 pb-2 border-2 border-gray-200">
                                    <div className="text-xl font-bold">Last 5 Investments</div>
                                    <table className="mt-2">
                                        <thead> 
                                            <tr className="border-b-2 border-gray-300">
                                                <th className="px-4 py-3 text-left">Date</th>
                                                <th className="px-4 py-3 text-left">Amount</th>
                                                <th className="px-4 py-3 text-left">Type</th>
                                            </tr>
                                        </thead>
                                    <tbody>
                                        {investmentData.map((investment)=>{
                                            return (<tr className="border-b-2 border-gray-300" key={investment.id}>
                                                <td className="px-4 py-3">
                                                    {new Date(investment.date).toLocaleDateString("en-IN", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    })}
                                                </td>
                                                <td className="px-4 py-3">{investment.amount}</td>
                                                <td className="px-4 py-3">{investment.type}</td>
                                            </tr>)
                                        })}
                                    </tbody>
            
                                    </table>
                                </div>
                                
                            </div>
                    
                        )}
        </div>
    )
}