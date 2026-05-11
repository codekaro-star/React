function SummaryPanel({ expenses }) {

  const totalExpenses = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  return (

    <div className="summary-box">

      <h2>Summary Panel</h2>

      <h3>
        Total Expenses: ₹{totalExpenses}
      </h3>

      <p>
        Total Entries: {expenses.length}
      </p>

    </div>

  );
}

export default SummaryPanel;