
function ExpenseIteam({ iteam, onDelete }) {
  return (
     <div
      className="expense-iteam"><p>{iteam.title}
          <span>${iteam.amount}</span></p>
          <i class="ri-close-line" 
          onClick={()=>onDelete(iteam.id)}></i>
          </div>       
  )
}

export default ExpenseIteam


