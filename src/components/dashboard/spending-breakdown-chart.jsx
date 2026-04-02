import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { CATEGORIES } from '../../data/categories';
import { formatINR } from '../../utils/formatCurrency';

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className='chart-tooltip'>
      <p className='chart-tooltip-label'>{name}</p>
      <p>
        <strong>{formatINR(value, { maximumFractionDigits: 0 })}</strong>
      </p>
    </div>
  );
}

const renderLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill='var(--color-primary)'
      textAnchor='middle'
      dominantBaseline='central'
      fontSize={11}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function SpendingBreakdownChart() {
  const transactions = useSelector((state) => state.transactions.items);

  const data = useMemo(() => {
    const expenseByCategory = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        expenseByCategory[t.category] =
          (expenseByCategory[t.category] || 0) + t.amount;
      });
    return Object.entries(expenseByCategory)
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [transactions]);

  if (!data.length) {
    return (
      <div className='chart-card card'>
        <div className='chart-head'>
          <h3 className='chart-title'>Spending breakdown</h3>
        </div>
        <div className='empty-state'>
          <p className='empty-state-title'>No expense data</p>
          <p className='empty-state-hint'>
            Add expenses to see categories here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className='chart-card card'>
      <div className='chart-head'>
        <h3 className='chart-title'>Spending breakdown</h3>
        <p className='chart-sub'>Share of total expenses by category</p>
      </div>
      <div className='chart-shell'>
        <ResponsiveContainer width='100%' height={260}>
          <PieChart>
            <Pie
              data={data}
              cx='50%'
              cy='45%'
              innerRadius={48}
              outerRadius={88}
              paddingAngle={3}
              labelLine={false}
              label={renderLabel}
              dataKey='value'
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORIES[entry.name]?.color || '#71717a'}
                />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
            <Legend
              formatter={(value) => value}
              wrapperStyle={{ fontSize: '11px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
