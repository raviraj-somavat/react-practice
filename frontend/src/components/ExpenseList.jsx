function ExpenseList({
  expenses,
  categories,
  selectedCategory,
  onCategoryChange,
  loading,
  onEdit,
  onDelete,
}) {
  return (
    <section className="card">
      <div className="list-header">
        <h2>Expenses</h2>
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="empty-state">Loading expenses...</p>
      ) : expenses.length === 0 ? (
        <p className="empty-state">No expenses found. Add one above!</p>
      ) : (
        <ul className="expense-list">
          {expenses.map((expense) => (
            <li key={expense._id} className="expense-item">
              <div className="expense-info">
                <div className="expense-title">{expense.title}</div>
                <div className="expense-meta">
                  <span className="badge">{expense.category}</span>
                  <span>
                    {expense.date
                      ? new Date(expense.date).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })
                      : ''}
                  </span>
                </div>
              </div>

              <div className="expense-right">
                <span className="expense-amount">
                  ₹{Number(expense.amount).toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <div className="expense-actions">
                  <button
                    type="button"
                    className="btn btn-small btn-secondary"
                    onClick={() => onEdit(expense)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() => onDelete(expense._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ExpenseList;
