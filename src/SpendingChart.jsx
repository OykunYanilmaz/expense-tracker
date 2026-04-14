import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer } from 'recharts';

const COLORS = {
  food:          '#fb923c',
  housing:       '#60a5fa',
  utilities:     '#c084fc',
  transport:     '#fbbf24',
  entertainment: '#f472b6',
  salary:        '#4ade80',
  other:         '#94a3b8',
};

const tooltipStyle = {
  background: '#1c2030',
  border: '1px solid #252a3a',
  borderRadius: '8px',
  color: '#f0ece3',
  fontFamily: "'Jost', sans-serif",
  fontSize: '0.85rem',
};

function SpendingChart({ transactions }) {
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const data = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return (
      <div className="chart-container">
        <h2>Spending by Category</h2>
        <p style={{ color: '#8a8fa8', fontSize: '0.875rem' }}>No expense data to display.</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h2>Spending by Category</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#252a3a" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#8a8fa8', fontFamily: "'Jost', sans-serif", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            tick={{ fill: '#8a8fa8', fontFamily: "'Syne Mono', monospace", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={56}
          />
          <Tooltip
            formatter={(value) => [`$${value.toFixed(2)}`, 'Amount']}
            contentStyle={tooltipStyle}
            cursor={{ fill: 'rgba(232, 184, 109, 0.06)' }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name] || COLORS.other} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingChart;
