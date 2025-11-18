import { useState, useEffect } from "react";
import ExpenseIteam from "./ExpenseIteam";

function ExpenseList({expenses, onDelete }) {
  if (expenses.length === 0)
    return <p className="no-expense">Value is not found</p>

  return (
    <div className="expense-list">
      {expenses.map((iteam) =>(
        <ExpenseIteam key={iteam.id} iteam={iteam}
         onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ExpenseList;



