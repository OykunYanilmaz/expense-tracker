import { useMemo } from 'react';

const fmt = (n) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Summary({ transactions }) {
  const { totalIncome, totalExpenses } = useMemo(() =>
    transactions.reduce(
      (acc, t) => {
        if (t.type === 'income') acc.totalIncome += t.amount;
        else acc.totalExpenses += t.amount;
        return acc;
      },
      { totalIncome: 0, totalExpenses: 0 }
    ),
    [transactions]
  );

  const balance = totalIncome - totalExpenses;
  const balanceClass = balance > 0 ? 'balance-positive' : balance < 0 ? 'balance-negative' : 'balance-amount';

  return (
    <div className="summary">
      <div className="summary-card">
        <h3>Income</h3>
        <p className="income-amount">${fmt(totalIncome)}</p>
      </div>
      <div className="summary-card">
        <h3>Expenses</h3>
        <p className="expense-amount">${fmt(totalExpenses)}</p>
      </div>
      <div className="summary-card">
        <h3>Balance</h3>
        <p className={balanceClass}>{balance < 0 ? '-' : ''}${fmt(Math.abs(balance))}</p>
      </div>
    </div>
  );
}

export default Summary
