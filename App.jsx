import { useState } from 'react';

import './styles.css';

import ExpenseForm from './component/ExpenseForm';
import ExpenseList from './component/ExpenseList';
import SummaryPanel from './component/SummaryPanel';

function App() {

  const [expenses, setExpenses] = useState([]);

  function addExpense(expense) {

    setExpenses([...expenses, expense]);

  }

  function deleteExpense(index) {

    const updatedExpenses =
      expenses.filter((_, i) => i !== index);

    setExpenses(updatedExpenses);

  }

  return (

    <div className="container">

      <h1>Expense Tracker</h1>

      <SummaryPanel expenses={expenses} />

      <ExpenseForm addExpense={addExpense} />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />

    </div>

  );
}

export default App;