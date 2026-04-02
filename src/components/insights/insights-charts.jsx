import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { CATEGORIES } from '../../data/categories';
import {
  format,
  parseISO,
  startOfMonth,
  eachMonthOfInterval,
  subMonths,
} from 'date-fns';
import { formatINR, formatAxisINR } from '../../utils/formatCurrency';

function BarTooltip({ active, payload, label }) {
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

export function MonthlyComparisonChart() {
  const transactions = useSelector((state) => state.transactions.items);

  const data = useMemo(() => {
    const end = new Date(2026, 3, 1);
    const months = eachMonthOfInterval({ start: subMonths(end, 5), end });
    return months.map((month) => {
      const label = format(month, 'MMM yy');
      const monthTx = transactions.filter((t) => {
        const d = parseISO(t.date);
        return (
          format(startOfMonth(d), 'yyyy-MM') ===
          format(startOfMonth(month), 'yyyy-MM')
        );
      });
      const income = Math.round(
        monthTx
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0),
      );
      const expenses = Math.round(
        monthTx
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0),
      );
      return { month: label, Income: income, Expenses: expenses };
    });
  }, [transactions]);

  return (
    <div className='insight-block card'>
      <h3 className='chart-title'>Monthly comparison</h3>
      <p className='chart-sub'>Income and expenses side by side</p>
      <div className='chart-shell'>
        <ResponsiveContainer width='100%' height={240}>
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            barGap={4}
          >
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
            <Tooltip content={<BarTooltip />} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey='Income' fill='#4ade80' radius={[4, 4, 0, 0]} />
            <Bar dataKey='Expenses' fill='#f87171' radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function TopCategoriesChart() {
  const transactions = useSelector((state) => state.transactions.items);

  const { data, total } = useMemo(() => {
    const catTotals = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
      });
    const rows = Object.entries(catTotals)
      .map(([name, value]) => ({
        name,
        value: Math.round(value),
        color: CATEGORIES[name]?.color || '#71717a',
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
    const sum = rows.reduce((s, d) => s + d.value, 0);
    return { data: rows, total: sum };
  }, [transactions]);

  const maxVal = data[0]?.value || 1;

  if (!data.length) {
    return (
      <div className='insight-block card'>
        <h3 className='chart-title'>Top spending categories</h3>
        <p className='chart-sub'>Largest expense buckets (all time)</p>
        <div className='empty-state'>
          <p className='empty-state-title'>No expenses recorded</p>
        </div>
      </div>
    );
  }

  return (
    <div className='insight-block card'>
      <h3 className='chart-title'>Top spending categories</h3>
      <p className='chart-sub'>Largest expense buckets (all time)</p>
      <div className='cat-rank-list'>
        {data.map((item, i) => (
          <div key={item.name} className='cat-rank-row'>
            <div className='cat-rank-left'>
              <span className='cat-rank-num'>{i + 1}</span>
              <span
                className='cat-rank-dot'
                style={{ background: item.color }}
              />
              <span className='cat-rank-name'>{item.name}</span>
            </div>
            <div className='cat-rank-right'>
              <div className='cat-rank-bar-wrap'>
                <div
                  className='cat-rank-bar'
                  style={{
                    width: `${(item.value / maxVal) * 100}%`,
                    background: item.color,
                  }}
                />
              </div>
              <span className='cat-rank-amt'>
                {formatINR(item.value, { maximumFractionDigits: 0 })}
              </span>
              <span className='cat-rank-pct'>
                {total ? `${((item.value / total) * 100).toFixed(0)}%` : '—'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InsightCards() {
  const transactions = useSelector((state) => state.transactions.items);

  const cards = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const income = transactions.filter((t) => t.type === 'income');

    const catTotals = {};
    expenses.forEach((t) => {
      catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
    });
    const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];

    const thisMonth = new Date(2026, 3, 1);
    const prevMonth = subMonths(thisMonth, 1);
    const thisMonthExp = expenses
      .filter(
        (t) =>
          format(parseISO(t.date), 'yyyy-MM') === format(thisMonth, 'yyyy-MM'),
      )
      .reduce((s, t) => s + t.amount, 0);
    const prevMonthExp = expenses
      .filter(
        (t) =>
          format(parseISO(t.date), 'yyyy-MM') === format(prevMonth, 'yyyy-MM'),
      )
      .reduce((s, t) => s + t.amount, 0);
    const changePercent =
      prevMonthExp > 0
        ? ((thisMonthExp - prevMonthExp) / prevMonthExp) * 100
        : 0;

    const totalIncome = income.reduce((s, t) => s + t.amount, 0);
    const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);
    const savingsRate =
      totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    const largest = [...transactions].sort((a, b) => b.amount - a.amount)[0];

    return [
      {
        title: 'Highest spending category',
        stat: topCat ? topCat[0] : '—',
        note: topCat
          ? `${formatINR(Math.round(topCat[1]), { maximumFractionDigits: 0 })} outflow in this category`
          : 'No expense rows yet.',
        accent: 'var(--color-danger)',
      },
      {
        title: 'Savings rate',
        stat: `${savingsRate.toFixed(1)}%`,
        note:
          savingsRate >= 20
            ? 'You are retaining a solid share of income.'
            : savingsRate >= 10
              ? 'Room to tighten recurring costs.'
              : 'Expenses are eating most of inflows.',
        accent:
          savingsRate >= 20
            ? 'var(--color-success)'
            : savingsRate >= 10
              ? 'var(--color-warning)'
              : 'var(--color-danger)',
      },
      {
        title: 'Largest single entry',
        stat: largest
          ? formatINR(largest.amount, { maximumFractionDigits: 0 })
          : '—',
        note: largest ? largest.description : 'No data.',
        accent: 'var(--color-secondary)',
      },
    ];
  }, [transactions]);

  return (
    <div className='insight-grid'>
      {cards.map((c, i) => (
        <div
          key={c.title}
          className='insight-card card'
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <div className='insight-flag' style={{ background: c.accent }} />
          <div className='insight-body'>
            <span className='insight-kicker'>{c.title}</span>
            <span className='insight-stat'>{c.stat}</span>
            <span className='insight-note'>{c.note}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
