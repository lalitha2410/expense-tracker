import { useSelector } from 'react-redux';
import { CATEGORIES } from '../../data/categories';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { formatINR } from '../../utils/formatCurrency';

export default function RecentTransactions() {
  const transactions = useSelector((state) => state.transactions.items);
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  return (
    <div className='recent-card card'>
      {recent.length === 0 ? (
        <div className='empty-state'>
          <p className='empty-state-title'>Nothing here yet</p>
          <p className='empty-state-hint'>
            Transactions you add will show up in this list.
          </p>
        </div>
      ) : (
        <div className='recent-list'>
          {recent.map((tx) => {
            const cat = CATEGORIES[tx.category] || CATEGORIES.Other;
            return (
              <div key={tx.id} className='recent-row'>
                <span
                  className='recent-dot'
                  style={{ background: cat.color }}
                />
                <div className='recent-info'>
                  <span className='recent-desc'>{tx.description}</span>
                  <span className='recent-meta'>
                    {' '}
                    {`(${tx.category})`} ·{' '}
                    {formatDistanceToNow(parseISO(tx.date), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
                <span
                  className={`recent-amt ${tx.type === 'income' ? 'income' : 'expense'}`}
                >
                  {tx.type === 'income' ? '+' : '−'}
                  {formatINR(tx.amount, { maximumFractionDigits: 0 })}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
