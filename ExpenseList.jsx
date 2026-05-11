function ExpenseList({ expenses, deleteExpense }) {

  return (

    <div className="table-box">

      <h2>Expense List</h2>

      <table border="1">

        <thead>

          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Description</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {expenses.map((expense, index) => (

            <tr key={index}>

              <td>{expense.date}</td>
              <td>{expense.category}</td>
              <td>{expense.amount}</td>
              <td>{expense.description}</td>

              <td>

                <button
                  onClick={() => deleteExpense(index)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default ExpenseList;