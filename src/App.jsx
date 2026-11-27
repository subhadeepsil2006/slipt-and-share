import { useEffect, useState } from "react";
import AddExpense from "./components/AddExpense";
import ExpenseItem from "./components/ExpenseItem";
import "./App.css";

function App() {
  const [expense, setExpense] = useState(() => {
    const savedExpense = localStorage.getItem("expenseTracker");

    return savedExpense ? JSON.parse(savedExpense) : [];
  });

  // Save expenses in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "expenseTracker",
      JSON.stringify(expense)
    );
  }, [expense]);

  // Delete single transaction
  const deleteExpense = (id) => {
    const filterData = expense.filter(
      (item) => item.id !== id
    );

    setExpense(filterData);
  };

  // Clear all transactions
  const clearAllExpenses = () => {
    if (expense.length === 0) {
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete all transactions?"
    );

    if (confirmDelete) {
      setExpense([]);
    }
  };

  // Total income
  const totalIncome = expense
    .filter((item) => item.type === "income")
    .reduce(
      (total, item) => total + Number(item.amount),
      0
    );

  // Total expenses
  const totalExpense = expense
    .filter((item) => item.type === "expense")
    .reduce(
      (total, item) => total + Number(item.amount),
      0
    );

  // Current balance
  const balance = totalIncome - totalExpense;

  // Currency format
  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="header-content">

          <div className="logo">
            <div className="logo-icon">
              💰
            </div>

            <div>
              <h1>Expense Tracker</h1>
              <p>Manage your money smartly</p>
            </div>
          </div>

        </div>
      </header>


      {/* Main Content */}
      <main className="container">

        {/* Summary Cards */}
        <section className="summary">

          <div className="summary-card balance-card">

            <div className="summary-icon">
              💳
            </div>

            <div>
              <p>Current Balance</p>

              <h2>
                {formatCurrency(balance)}
              </h2>
            </div>

          </div>


          <div className="summary-card income-card">

            <div className="summary-icon">
              📈
            </div>

            <div>
              <p>Total Income</p>

              <h2>
                {formatCurrency(totalIncome)}
              </h2>
            </div>

          </div>


          <div className="summary-card expense-card">

            <div className="summary-icon">
              📉
            </div>

            <div>
              <p>Total Expenses</p>

              <h2>
                {formatCurrency(totalExpense)}
              </h2>
            </div>

          </div>

        </section>


        {/* Dashboard */}
        <section className="dashboard">

          {/* Add Expense */}
          <AddExpense
            expense={expense}
            setExpense={setExpense}
          />


          {/* Transaction History */}
          <div className="history-card">

            <div className="history-header">

              <div>
                <h2>Transaction History</h2>

                <p>
                  {expense.length} transaction
                  {expense.length !== 1 ? "s" : ""}
                </p>
              </div>


              {expense.length > 0 && (
                <button
                  className="clear-button"
                  onClick={clearAllExpenses}
                >
                  Clear All
                </button>
              )}

            </div>


            {/* Empty State */}
            {expense.length === 0 ? (

              <div className="empty-state">

                <div className="empty-icon">
                  📊
                </div>

                <h3>
                  No transactions yet
                </h3>

                <p>
                  Add your first income or expense
                  to start tracking your money.
                </p>

              </div>

            ) : (

              <div className="expense-list">

                {expense.map((item) => (

                  <ExpenseItem
                    key={item.id}
                    item={item}
                    deleteExpense={deleteExpense}
                  />

                ))}

              </div>

            )}

          </div>

        </section>

      </main>


      {/* Footer */}
      <footer className="footer">
        <p>
          Expense Tracker • Built with React
        </p>
      </footer>

    </div>
  );
}

export default App;