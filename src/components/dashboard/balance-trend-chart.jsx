import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  format,
  parseISO,
  startOfMonth,
  eachMonthOfInterval,
  subMonths,
} from 'date-fns';
import { formatINR, formatAxisINR } from '../../utils/formatCurrency';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className='chart-tooltip'>
      <p className='chart-tooltip-label'>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}:{' '}
          <strong>{formatINR(p.value, { maximumFractionDigits: 0 })}</strong>
        </p>
      ))}
    </div>
  );
}

export default function BalanceTrendChart() {
  const transactions = useSelector((state) => state.transactions.items);

  const data = useMemo(() => {
    const end = new Date(2026, 3, 1);
    const start = subMonths(end, 5);
    const months = eachMonthOfInterval({ start, end });
    return months.map((month) => {
      const label = format(month, 'MMM yy');
      const monthTx = transactions.filter((t) => {
        const d = parseISO(t.date);
        return (
          format(startOfMonth(d), 'yyyy-MM') ===
          format(startOfMonth(month), 'yyyy-MM')
        );
      });
      const income = monthTx
        .filter((t) => t.type === 'income')
        .reduce((s, t) => s + t.amount, 0);
      const expenses = monthTx
        .filter((t) => t.type === 'expense')
        .reduce((s, t) => s + t.amount, 0);
      return {
        month: label,
        Income: Math.round(income),
        Expenses: Math.round(expenses),
        Net: Math.round(income - expenses),
      };
    });
  }, [transactions]);

  return (
    <div className='chart-card card'>
      <div className='chart-head'>
        <h3 className='chart-title'>Balance trend</h3>
        <p className='chart-sub'>
          Monthly income, expenses, and net (last six months)
        </p>
      </div>
      <div className='chart-shell'>
        <ResponsiveContainer width='100%' height={260}>
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id='colorIncome' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#4ade80' stopOpacity={0.35} />
                <stop offset='95%' stopColor='#4ade80' stopOpacity={0} />
              </linearGradient>
              <linearGradient id='colorExpenses' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#f87171' stopOpacity={0.35} />
                <stop offset='95%' stopColor='#f87171' stopOpacity={0} />
              </linearGradient>
              <linearGradient id='colorNet' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#a1a1aa' stopOpacity={0.35} />
                <stop offset='95%' stopColor='#a1a1aa' stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray='3 3'
              stroke='rgba(255,255,255,0.05)'
            />
            <XAxis
              dataKey='month'
              tick={{ fill: 'var(--color-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={formatAxisINR}
              tick={{ fill: 'var(--color-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<ChartTooltip />} />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
            <Area
              type='monotone'
              dataKey='Income'
              stroke='#4ade80'
              strokeWidth={2}
              fill='url(#colorIncome)'
              dot={{ fill: '#4ade80', r: 3 }}
            />
            <Area
              type='monotone'
              dataKey='Expenses'
              stroke='#f87171'
              strokeWidth={2}
              fill='url(#colorExpenses)'
              dot={{ fill: '#f87171', r: 3 }}
            />
            <Area
              type='monotone'
              dataKey='Net'
              stroke='#a1a1aa'
              strokeWidth={2}
              fill='url(#colorNet)'
              dot={{ fill: '#a1a1aa', r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
