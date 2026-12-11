"use client"
import { useEffect, useState } from "react";
import { deleteExpense, deleteIncome, deleteInvestment, fetchTableData, updateExpense, updateIncome, updateInvestment } from "../actions";
import { Pen, Trash } from "lucide-react";
import { start } from "repl";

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

interface Income {
    id: number;
    date: string;
    amount: string;
    source: string;
    note: string;
}

interface TRData {
    id: string;
    name: string;
    transaction_type: string;
}

type Props = {
    trData: TRData[];
}

type tableData = Expense | Income | Investment;

export default function HistoryData(props:Props){
    const [editOpen,setEditOpen] = useState(false);
    const [deleteOpen,setDeleteOpen] = useState(false);
   
    const [expenseData,setExpenseData] = useState<Expense[]>([]);
    const [selectedExpenseData,setSelectedExpenseData] = useState<Expense | null>(null);

    const [investmentData,setInvestmentData] = useState<Investment[]>([]);
    const [selectedInvestmentData,setSelectedInvestmentData] = useState<Investment | null>(null);

    const [incomeData,setIncomeData] = useState<Income[]>([]);
    const [selectedIncomeData,setSelectedIncomeData] = useState<Income | null>(null);


    const [selectedType, setSelectedType] = useState('Expense');

    const [startDate, setStartDate] = useState(() => formatDate(new Date()));
    const [endDate, setEndDate] = useState(() => formatDate(new Date()));
    const [isDownloading,setIsDownloading] = useState(false);


    const [selectedPill, setSelectedPill] = useState("Today");

    useEffect(() => {
        const today = formatDate(new Date());
        void fetchTableData("expense", undefined, today, today).then(setExpenseData);
    }, []);

    const pills = ["Today", "This Month", "Last Month"];

    const transactionData = props.trData;

    const expenseCategories = transactionData.filter(
        (category) => category.transaction_type === "Expense"
    );

    const incomeSources = transactionData.filter(
        (category) => category.transaction_type === "Income"
    );

    const investmentType = transactionData.filter(
        (category) => category.transaction_type === "Investment"
    );
    // const expenseData = eData;
    // const investmentData = ivData;
    // const incomeData = incData;

    async function handleApplyFilters() {

        if (startDate && endDate && startDate > endDate) {
            alert("Start date cannot be after end date");
            return;
        }

        if (selectedType === "Expense") {
            const data = await fetchTableData(
                "expense", undefined, startDate, endDate
            );
            setExpenseData(data);

        } else if (selectedType === "Income") {
            const data = await fetchTableData(
                "income", undefined, startDate, endDate
            );
            setIncomeData(data);

        } else {
            const data = await fetchTableData(
                "investment", undefined, startDate, endDate
            );
            setInvestmentData(data);
        }
    }

    async function refreshSelectedTable() {
        if (selectedType === "Expense") {
            setExpenseData(await fetchTableData("expense", undefined, startDate, endDate));
        } else if (selectedType === "Income") {
            setIncomeData(await fetchTableData("income", undefined, startDate, endDate));
        } else {
            setInvestmentData(await fetchTableData("investment", undefined, startDate, endDate));
        }
    }

    async function handleDownload(){
        if(!startDate || !endDate || startDate>endDate){
            alert("Please select valid date range")
            return;
        }

        try{
            setIsDownloading(true);
            const response = await fetch(
                `/api/export?startDate=${startDate}&endDate=${endDate}`
            );
            if(!response.ok){
                throw new Error("Failed to download excel")
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download=`transactions_${startDate}_to_${endDate}.xlsx`;

            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);
        }catch(error){
            console.error(error);
        }finally{
            setIsDownloading(false);
        }
    }

    function selectPill(pill: string) {
        const today = new Date();
        let start: Date;
        let end: Date = today;

        if (pill === "Today") {
            start = today;
        }
        else if (pill === "This Month") {
            start = new Date(today.getFullYear(), today.getMonth(), 1);
        }
        else if (pill === "Last Month") {
            start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
            end = new Date(today.getFullYear(), today.getMonth(), 0);
        }
        else {
            return;
        }

        setStartDate(formatDate(start));
        setEndDate(formatDate(end));
        setSelectedPill(pill);
    }

    function closePill(e:React.MouseEvent,pill:string){
        e.stopPropagation();
        if(selectedPill===pill){
            setSelectedPill("Today");
        }
    }

    function formatDate(date: Date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function dateInputValue(value: string) {
        // SQL date values already start with the YYYY-MM-DD value expected by
        // an input[type=date]. Avoid parsing through UTC, which can shift a day.
        return value.slice(0, 10);
    }


    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8 md:py-10">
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

                        <div className="mx-5 mt-3">
                            <div className="mt-2">
                                <label className="font-bold">Start Date:</label>
                                <input type="date" name="start" value={startDate} onChange={(e)=>{
                                        setStartDate(e.target.value)
                                        setSelectedPill("");
                                    }} 
                                    className="ml-2"/>
                            </div>
                            <div className="mt-2">
                                <label className="font-bold">End Date:</label>
                                <input type="date" name="end" value={endDate} onChange={(e)=>{
                                        setEndDate(e.target.value)
                                        setSelectedPill("");
                                    }} className="ml-4"/>
                            </div>
                            <div className="pills flex gap-2 my-2">
                                    {pills.map((pill) => (
                                        <div
                                            key={pill}
                                            onClick={() => selectPill(pill)}
                                            className={`px-2 py-1 rounded-full text-[12px] cursor-pointer
                                                ${selectedPill === pill
                                                    ? "bg-black text-white"
                                                    : "bg-gray-300 text-gray-700"
                                                }`}
                                        >
                                            {pill}
                                            {selectedPill===pill && (
                                                <button className="ml-2" onClick={(e)=>closePill(e,pill)}>x</button>

                                            )}
                                        </div>
                                    ))}
                                
                            </div>
                            <div className="flex justify-end mt-2">
                                <button onClick={handleApplyFilters} className="mt-2 bg-black text-white rounded-md px-4 py-1">Apply Filters</button>
                            </div>
                        </div>
                    
                        {selectedType=='Expense'  &&  (<div id="expense-form" className="mx-auto mt-3 max-w-5xl rounded-2xl border bg-white p-4 shadow-sm md:p-7">                               
                                <div className="p-1 pb-2 border-2 border-gray-200">
                                    <div className="text-xl font-bold text-center">Expenses History</div>
                                    <div className="mt-2 overflow-x-auto">
                                    <table className="w-full min-w-[36rem]">
                                        <thead> 
                                            <tr className="border-b-2 border-gray-300">
                                                <th className="px-4 py-3 text-left">Date</th>
                                                <th className="px-4 py-3 text-left">Amount</th>
                                                <th className="px-4 py-3 text-left">Category</th>
                                                <th className="px-4 py-3 text-left">Edit</th>
                                                <th className="px-4 py-3 text-left">Delete</th>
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
                                                <td className="px-4 py-3 cursor-pointer" onClick={()=>{
                                                    setSelectedExpenseData(expense);
                                                    setEditOpen(true);
                                                }}><Pen/></td>
                                                <td className="px-4 py-3" onClick={()=>{
                                                    setSelectedExpenseData(expense);
                                                    setDeleteOpen(true);
                                                }}><Trash/></td>
                                            </tr>)
                                        })}
                                    </tbody>
            
                                    </table>
                                    </div>

                                    {editOpen && selectedExpenseData && (
                                        <div
                                            className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm"
                                            onClick={() => setEditOpen(false)}
                                        >
                                            <div
                                                className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <form
                                                    action={async (formData) => {
                                                        await updateExpense(formData);
                                                        await refreshSelectedTable();
                                                        setEditOpen(false);
                                                        setSelectedExpenseData(null);
                                                    }}
                                                    className="rounded-2xl border bg-white p-4 shadow-sm md:p-6"
                                                >
                                                    {/* Pass the ID to the server action */}
                                                    <input
                                                        type="hidden"
                                                        name="id"
                                                        value={selectedExpenseData.id}
                                                    />

                                                    <div className="my-3 grid gap-2">
                                                        <label>Date</label>
                                                        <input
                                                            type="date"
                                                            name="date"
                                                            defaultValue={dateInputValue(selectedExpenseData.date)}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Amount</label>
                                                        <input
                                                            type="number"
                                                            name="amount"
                                                            defaultValue={selectedExpenseData.amount}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Category</label>
                                                        <select name="category" defaultValue={selectedExpenseData.category} className="input-css">
                                                                {expenseCategories.map((category)=>(
                                                                    <option key={category.id} value={category.name}>
                                                                        {category.name}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Note</label>
                                                        <input
                                                            type="text"
                                                            name="note"
                                                            defaultValue={selectedExpenseData.note ?? ""}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <button
                                                        className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                                        type="submit"
                                                    >
                                                        Update Expense
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => setEditOpen(false)}
                                                        className="my-2 mx-2 rounded-md border px-4 py-2"
                                                    >
                                                        Cancel
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    )}

                                    {deleteOpen && selectedExpenseData && (
                                        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm" onClick={()=>setDeleteOpen(false)}>
                                            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl" onClick={(e)=>e.stopPropagation()}>
                                                <form action={async (formData) => {
                                                    await deleteExpense(formData);
                                                    await refreshSelectedTable();
                                                    setDeleteOpen(false);
                                                    setSelectedExpenseData(null);
                                                }} className="rounded-2xl border bg-white p-4 shadow-sm md:p-6">
                                                        <div>Are you sure you want to delete the expense?</div>
                                                        <div >
                                                            <input type="hidden" name="id" value={selectedExpenseData.id}/>
                                                            <button 
                                                                className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                                                type="submit"
                                                            >Delete</button>
                                                            <button type="button" onClick={()=>setDeleteOpen(false)} className="my-2 mx-2 rounded-md border px-4 py-2">Cancel</button>
                                                        </div>
                                                        
                                                </form>
                                                <div></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                    
                        )}
            
                        {selectedType=='Income' && (<div id="income-form" className="mx-auto mt-3 max-w-5xl rounded-2xl border bg-white p-4 shadow-sm md:p-7">
                               <div className="p-1 pb-2 border-2 border-gray-200">
                                    <div className="text-xl font-bold text-center">Income History</div>
                                    <div className="mt-2 overflow-x-auto">
                                    <table className="w-full min-w-[36rem]">
                                        <thead> 
                                            <tr className="border-b-2 border-gray-300">
                                                <th className="px-4 py-3 text-left">Date</th>
                                                <th className="px-4 py-3 text-left">Amount</th>
                                                <th className="px-4 py-3 text-left">Source</th>
                                                <th className="px-4 py-3 text-left">Edit</th>
                                                <th className="px-4 py-3 text-left">Delete</th>
                                            </tr>
                                        </thead>
                                    <tbody>
                                        {incomeData.map((income)=>{
                                            return (<tr className="border-b-2 border-gray-300" key={income.id}>
                                                <td className="px-4 py-3">
                                                    {new Date(income.date).toLocaleDateString("en-IN", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    })}
                                                </td>
                                                <td className="px-4 py-3">{income.amount}</td>
                                                <td className="px-4 py-3">{income.source}</td>
                                                <td className="px-4 py-3 cursor-pointer" onClick={()=>{
                                                    setSelectedIncomeData(income);
                                                    setEditOpen(true);
                                                }}><Pen/></td>
                                                <td className="px-4 py-3" onClick={()=>{
                                                    setSelectedIncomeData(income);
                                                    setDeleteOpen(true);
                                                }}><Trash/></td>
                                            </tr>)
                                        })}
                                    </tbody>
            
                                    </table>
                                    </div>

                                    {editOpen && selectedIncomeData && (
                                        <div
                                            className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm"
                                            onClick={() => setEditOpen(false)}
                                        >
                                            <div
                                                className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <form
                                                    action={async (formData) => {
                                                        await updateIncome(formData);
                                                        await refreshSelectedTable();
                                                        setEditOpen(false);
                                                        setSelectedIncomeData(null);
                                                    }}
                                                    className="rounded-2xl border bg-white p-4 shadow-sm md:p-6"
                                                >
                                                    {/* Pass the ID to the server action */}
                                                    <input
                                                        type="hidden"
                                                        name="id"
                                                        value={selectedIncomeData.id}
                                                    />

                                                    <div className="my-3 grid gap-2">
                                                        <label>Date</label>
                                                        <input
                                                            type="date"
                                                            name="date"
                                                            defaultValue={dateInputValue(selectedIncomeData.date)}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Amount</label>
                                                        <input
                                                            type="number"
                                                            name="amount"
                                                            defaultValue={selectedIncomeData.amount}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Source</label>
                                                        <select name="source" defaultValue={selectedIncomeData.source} className="input-css">
                                                                {incomeSources.map((source)=>(
                                                                    <option key={source.id} value={source.name}>
                                                                        {source.name}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Note</label>
                                                        <input
                                                            type="text"
                                                            name="note"
                                                            defaultValue={selectedIncomeData.note ?? ""}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <button
                                                        className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                                        type="submit"
                                                    >
                                                        Update Income
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => setEditOpen(false)}
                                                        className="my-2 mx-2 rounded-md border px-4 py-2"
                                                    >
                                                        Cancel
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    )}

                                    {deleteOpen && selectedIncomeData && (
                                        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm" onClick={()=>setDeleteOpen(false)}>
                                            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl" onClick={(e)=>e.stopPropagation()}>
                                                <form action={async (formData) => {
                                                    await deleteIncome(formData);
                                                    await refreshSelectedTable();
                                                    setDeleteOpen(false);
                                                    setSelectedIncomeData(null);
                                                }} className="rounded-2xl border bg-white p-4 shadow-sm md:p-6">
                                                        <div>Are you sure you want to delete the income?</div>
                                                        <div >
                                                            <input type="hidden" name="id" value={selectedIncomeData.id}/>
                                                            <button 
                                                                className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                                                type="submit"
                                                            >Delete</button>
                                                            <button type="button" onClick={()=>setDeleteOpen(false)} className="my-2 mx-2 rounded-md border px-4 py-2">Cancel</button>
                                                        </div>
                                                        
                                                </form>
                                                <div></div>
                                            </div>
                                        </div>
                                    )}
                                </div>   
                            </div>
                    
                        )}
                        
                        {selectedType=='Investment' && (<div id="investment-form" className="mx-auto mt-3 max-w-5xl rounded-2xl border bg-white p-4 shadow-sm md:p-7">                                
                                <div className="p-1 pb-2 border-2 border-gray-200">
                                    <div className="text-xl font-bold text-center">Investments History</div>
                                    <div className="mt-2 overflow-x-auto">
                                    <table className="w-full min-w-[36rem]">
                                        <thead> 
                                            <tr className="border-b-2 border-gray-300">
                                                <th className="px-4 py-3 text-left">Date</th>
                                                <th className="px-4 py-3 text-left">Amount</th>
                                                <th className="px-4 py-3 text-left">Type</th>
                                                <th className="px-4 py-3 text-left">Edit</th>
                                                <th className="px-4 py-3 text-left">Delete</th>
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
                                                <td className="px-4 py-3 cursor-pointer" onClick={()=>{
                                                    setSelectedInvestmentData(investment);
                                                    setEditOpen(true);
                                                }}><Pen/></td>
                                                <td className="px-4 py-3" onClick={()=>{
                                                    setSelectedInvestmentData(investment);
                                                    setDeleteOpen(true);
                                                }}><Trash/></td>
                                            </tr>)
                                        })}
                                    </tbody>
            
                                    </table>
                                    </div>
                                    {editOpen && selectedInvestmentData && (
                                        <div
                                            className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm"
                                            onClick={() => setEditOpen(false)}
                                        >
                                            <div
                                                className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <form
                                                    action={async (formData) => {
                                                        await updateInvestment(formData);
                                                        await refreshSelectedTable();
                                                        setEditOpen(false);
                                                        setSelectedInvestmentData(null);
                                                    }}
                                                    className="rounded-2xl border bg-white p-4 shadow-sm md:p-6"
                                                >
                                                    {/* Pass the ID to the server action */}
                                                    <input
                                                        type="hidden"
                                                        name="id"
                                                        value={selectedInvestmentData.id}
                                                    />

                                                    <div className="my-3 grid gap-2">
                                                        <label>Date</label>
                                                        <input
                                                            type="date"
                                                            name="date"
                                                            defaultValue={dateInputValue(selectedInvestmentData.date)}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Amount</label>
                                                        <input
                                                            type="number"
                                                            name="amount"
                                                            defaultValue={selectedInvestmentData.amount}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Type</label>
                                                        <select name="type" defaultValue={selectedInvestmentData.type} className="input-css">
                                                                {investmentType.map((type)=>(
                                                                    <option key={type.id} value={type.name}>
                                                                        {type.name}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>

                                                    <div className="my-3 grid gap-2">
                                                        <label>Note</label>
                                                        <input
                                                            type="text"
                                                            name="note"
                                                            defaultValue={selectedInvestmentData.note ?? ""}
                                                            className="input-css"
                                                        />
                                                    </div>

                                                    <button
                                                        className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                                        type="submit"
                                                    >
                                                        Update Investment
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => setEditOpen(false)}
                                                        className="my-2 mx-2 rounded-md border px-4 py-2"
                                                    >
                                                        Cancel
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    )}

                                    {deleteOpen && selectedInvestmentData && (
                                        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm" onClick={()=>setDeleteOpen(false)}>
                                            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl" onClick={(e)=>e.stopPropagation()}>
                                                <form action={async (formData) => {
                                                    await deleteInvestment(formData);
                                                    await refreshSelectedTable();
                                                    setDeleteOpen(false);
                                                    setSelectedInvestmentData(null);
                                                }} className="rounded-2xl border bg-white p-4 shadow-sm md:p-6">
                                                        <div>Are you sure you want to delete the income?</div>
                                                        <div >
                                                            <input type="hidden" name="id" value={selectedInvestmentData.id}/>
                                                            <button 
                                                                className="my-2 rounded-md bg-black px-4 py-2 text-white"
                                                                type="submit"
                                                            >Delete</button>
                                                            <button type="button" onClick={()=>setDeleteOpen(false)} className="my-2 mx-2 rounded-md border px-4 py-2">Cancel</button>
                                                        </div>
                                                        
                                                </form>
                                                <div></div>
                                            </div>
                                        </div>
                                    )}
                                </div>                                
                            </div>
                    
                        )}

                        <div className="flex justify-center">
                            <button className=" bg-black text-white mx-auto rounded-md py-2 px-10" onClick={handleDownload} disabled={isDownloading}>{isDownloading?"Generating Excel":"Download data"}</button>
                        </div>
                        <div className="text-center text-sm text-gray-500 mt-2">(Downloads all the data in the selected duration)</div>
                        
        </div>
    )
}
