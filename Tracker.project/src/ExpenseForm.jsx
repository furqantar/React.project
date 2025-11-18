import { useState, useEffect, useRef } from "react";


function ExpenseForm({ onaddExpense }){
    const [title, setTitle] =useState("")
    const [amount, setAmount] =useState("")
    const titleref =useRef();

    const handlesubmit =(e)=>{
    e.preventDefault();
   if (!title || !amount) return alert("Please fill all fields");
      const newExpense={
    id:Date.now(),
    title,
    amount:parseFloat(amount)
}
onaddExpense(newExpense)
setAmount("")
setTitle("")
titleref.current.focus();
}
    return(
        <div>
         <form className="expnse-form" onSubmit={handlesubmit}>
        <input placeholder="Expense Title" type="text" value={title}
        onChange={(e)=>setTitle(e.target.value)} ref={titleref}></input>
        <input placeholder="Amount" type="Number" value={amount}
          onChange={(e)=>setAmount(e.target.value)}></input>
        <button type="submit"> Add Expense</button>
      </form>
        </div>
    )
}

export default ExpenseForm;
