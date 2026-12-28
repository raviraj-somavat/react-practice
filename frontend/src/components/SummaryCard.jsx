function SummaryCard({ selectedCategory, totalAmount, count }) {
  return (
    <section className="summary-card">
      <div>
        <span className="summary-label">
          Total ({selectedCategory === 'All' ? 'All Categories' : selectedCategory})
        </span>
        <h2 className="summary-total">
          ₹{Number(totalAmount || 0).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </h2>
      </div>
      <div className="summary-count">
        <span>{count}</span> {count === 1 ? 'expense' : 'expenses'}
      </div>
    </section>
  );
}

export default SummaryCard;
