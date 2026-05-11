import { useState } from 'react';

function ExpenseForm({ addExpense }) {

  const [date, setDate] = useState('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(e) {

    e.preventDefault();

    const newExpense = {
      date: date,
      category: category,
      amount: amount,
      description: description
    };

    addExpense(newExpense);

    setDate('');
    setCategory('');
    setAmount('');
    setDescription('');
  }

  return (

    <div className="form-box">

      <form onSubmit={handleSubmit}>

        <label>Date:</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <br /><br />

        <label>Category:</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >

          <option value="">Select</option>

          <option value="Food">
            Food
          </option>

          <option value="Transportation">
            Transportation
          </option>

          <option value="Entertainment">
            Entertainment
          </option>

          <option value="Utilities">
            Utilities
          </option>

          <option value="Other">
            Other
          </option>

        </select>

        <br /><br />

        <label>Amount:</label>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <br /><br />

        <label>Description:</label>

        <br />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Add Expense
        </button>

      </form>

    </div>

  );
}

export default ExpenseForm;