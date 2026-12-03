import { getTransactionCategories } from "../actions";
import AddTransactionCategoryForm from "../components/add_transaction_form";

export default async function AddTransactionCategory(){


    const transactionData = await getTransactionCategories();
   
    return (
       <div>
            <AddTransactionCategoryForm initialData={transactionData}></AddTransactionCategoryForm>
       </div>
    )
}