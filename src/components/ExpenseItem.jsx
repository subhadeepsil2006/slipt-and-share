function ExpenseItem({ item, deleteExpense }) {

  const formatAmount = (amount) => {
    return `₹${Number(amount).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    )}`;
  };


  return (
    <div
      className={`expense-item ${
        item.type === "income"
          ? "income-item"
          : "expense-item-red"
      }`}
    >

      {/* Left */}
      <div className="expense-info">

        <div className="expense-icon">
          {item.type === "income"
            ? "💰"
            : "💸"}
        </div>


        <div className="expense-details">

          <h3>
            {item.title}
          </h3>

          <div className="expense-meta">

            <span>
              {item.category}
            </span>

            <span>•</span>

            <span>
              {item.date}
            </span>

          </div>

        </div>

      </div>


      {/* Right */}
      <div className="expense-actions">

        <strong
          className={
            item.type === "income"
              ? "income-amount"
              : "expense-amount"
          }
        >
          {item.type === "income"
            ? "+"
            : "-"}

          {formatAmount(item.amount)}
        </strong>


        <button
          className="delete-button"
          onClick={() =>
            deleteExpense(item.id)
          }
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default ExpenseItem;