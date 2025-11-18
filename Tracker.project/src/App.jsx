import { useState, useEffect } from 'react'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import ExpenseIteam from './ExpenseIteam';
import './App.css'

function App() {
  const [expenses, setExpenses] = useState (() =>{
    const saved =localStorage.getItem("expenses")
    return saved ? JSON.parse(saved) :[];
  })
       useEffect(() =>{
    localStorage.setItem
("expenses", JSON.stringify(expenses))
   },[expenses])

  const addExpense = (expense) => {
   setExpenses((prev) => [...prev, expense]); 
  }
  const deteleExpense =(id) =>{
    setExpenses((prev) => prev.filter((iteam) => iteam.id !=id))  
  }
  const Totalexpense =  expenses.reduce((sum,iteam)=>
     sum + iteam.amount, 0)

  return (
    <div className="app-container">
      <h1>Expense Tracker</h1>
      <ExpenseForm onaddExpense={addExpense}/>
      <h3 className="total">Total Expense: PKR {Totalexpense.toFixed(2)}</h3>
      <ExpenseList expenses={expenses} onDelete={deteleExpense}/>
    </div>
  )
}

export default App;
