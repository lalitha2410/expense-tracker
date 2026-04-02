import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { summarizeTransactions } from '../../utils/filterTransactions';
import { formatINR } from '../../utils/formatCurrency';

export default function SummaryCards() {
  const items = useSelector((state) => state.transactions.items);
  const { income, expenses, balance, savingsRate } = useMemo(
    () => summarizeTransactions(items),
    [items],
  );

  const cards = [
    {
      id: 'balance',
      label: 'Total balance',
      value: formatINR(balance, { maximumFractionDigits: 0 }),
      sub: `Savings rate ${savingsRate.toFixed(1)}%`,
      valueClass:
        balance >= 0
          ? 'summary-pill-value--success'
          : 'summary-pill-value--danger',
    },
    {
      id: 'income',
      label: 'Income',
      value: formatINR(income, { maximumFractionDigits: 0 }),
      sub: 'All-time credits',
      valueClass: 'summary-pill-value--success',
    },
    {
      id: 'expenses',
      label: 'Expenses',
      value: formatINR(expenses, { maximumFractionDigits: 0 }),
      sub: 'All-time debits',
      valueClass: 'summary-pill-value--danger',
    },
  ];

  return (
    <div className='summary-row'>
      {cards.map((card, i) => (
        <article
          key={card.id}
          className='summary-pill'
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <span className='summary-pill-label'>{card.label}</span>
          <span className={`summary-pill-value ${card.valueClass}`}>
            {card.value}
          </span>
          <span className='summary-pill-sub'>{card.sub}</span>
        </article>
      ))}
    </div>
  );
}
