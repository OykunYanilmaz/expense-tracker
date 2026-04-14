import { useState, useMemo } from 'react'
import { CATEGORIES, CATEGORY_COLORS } from './constants'

const AMOUNT_FORMAT_OPTIONS = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

function TransactionList({ transactions, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const filtered = useMemo(() =>
    transactions.filter(t => {
      const typeMatch = filterType === 'all' || t.type === filterType;
      const categoryMatch = filterCategory === 'all' || t.category === filterCategory;
      return typeMatch && categoryMatch;
    }),
    [transactions, filterType, filterCategory]
  );

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) onDelete(id);
  };

  return (
    <div className="transactions">
      <h2>Transactions</h2>
      <div className="filters">
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', color: '#8a8fa8', padding: '1.5rem 0' }}>
                No transactions match the selected filters.
              </td>
            </tr>
          ) : (
            filtered.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.description}</td>
                <td>
                  <span className="category-badge">
                    <span
                      className="category-dot"
                      style={{ background: CATEGORY_COLORS[t.category] || CATEGORY_COLORS.other }}
                    />
                    {t.category}
                  </span>
                </td>
                <td className={t.type === "income" ? "income-amount" : "expense-amount"}>
                  {t.type === "income" ? "+" : "−"}${t.amount.toLocaleString('en-US', AMOUNT_FORMAT_OPTIONS)}
                </td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(t.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList
