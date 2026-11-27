import { useState } from "react";

function AddExpense({ expense, setExpense }) {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );


  const addExpense = (e) => {
    e.preventDefault();

    // Validate title
    if (!title.trim()) {
      alert("Please enter transaction name.");
      return;
    }

    // Validate amount
    if (!amount || Number(amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    // Create transaction
    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type: type,
      category: category,
      date: date,
    };

    console.log(newExpense);

    // Add transaction
    setExpense([
      newExpense,
      ...expense
    ]);

    // Reset form
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");

    setDate(
      new Date().toISOString().split("T")[0]
    );
  };


  return (
    <div className="add-expense-card">

      <h2>Add Transaction</h2>

      <p className="form-subtitle">
        Add your income or expense
      </p>


      <form onSubmit={addExpense}>

        {/* Transaction Name */}
        <div className="form-group">

          <label>
            Transaction Name
          </label>

          <input
            type="text"
            placeholder="e.g. Grocery, Salary..."
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

        </div>


        {/* Amount */}
        <div className="form-group">

          <label>
            Amount
          </label>

          <input
            type="number"
            placeholder="Enter amount"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
          />

        </div>


        {/* Transaction Type */}
        <div className="form-group">

          <label>
            Transaction Type
          </label>

          <div className="type-buttons">

            <button
              type="button"
              className={
                type === "expense"
                  ? "type-button active-expense"
                  : "type-button"
              }
              onClick={() =>
                setType("expense")
              }
            >
              💸 Expense
            </button>


            <button
              type="button"
              className={
                type === "income"
                  ? "type-button active-income"
                  : "type-button"
              }
              onClick={() =>
                setType("income")
              }
            >
              💰 Income
            </button>

          </div>

        </div>


        {/* Category */}
        <div className="form-group">

          <label>
            Category
          </label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
          >

            <option value="Food">
              🍔 Food
            </option>

            <option value="Shopping">
              🛍️ Shopping
            </option>

            <option value="Transport">
              🚗 Transport
            </option>

            <option value="Bills">
              🧾 Bills
            </option>

            <option value="Entertainment">
              🎬 Entertainment
            </option>

            <option value="Education">
              📚 Education
            </option>

            <option value="Health">
              ❤️ Health
            </option>

            <option value="Salary">
              💼 Salary
            </option>

            <option value="Other">
              📦 Other
            </option>

          </select>

        </div>


        {/* Date */}
        <div className="form-group">

          <label>
            Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

        </div>


        {/* Add Button */}
        <button
          type="submit"
          className="add-button"
        >
          + Add Transaction
        </button>

      </form>

    </div>
  );
}

export default AddExpense;