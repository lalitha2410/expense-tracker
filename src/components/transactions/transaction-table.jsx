import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Tooltip } from 'react-tooltip';
import {
  deleteTransaction,
  openForm,
} from '../../store/slices/transactionsSlice';
import { CATEGORIES } from '../../data/categories';
import { filterTransactions } from '../../utils/filterTransactions';
import { Pencil, Trash } from 'lucide-react';
import { VIEWER_TIP } from '../../utils/constants';
import ConfirmModal from '../common/confirmation-modal';
import toast from 'react-hot-toast';
import { formatINR } from '../../utils/formatCurrency';

export default function TransactionTable() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.transactions.items);
  const filters = useSelector((state) => state.transactions.filters);
  const role = useSelector((state) => state.ui.role);
  const isAdmin = role === 'admin';

  const [confirmId, setConfirmId] = useState(null);

  const transactions = useMemo(
    () => filterTransactions(items, filters),
    [items, filters],
  );

  const handleDelete = () => {
    dispatch(deleteTransaction(confirmId));
    toast.success('Transaction deleted.');
  };

  const handleEdit = (tx) => {
    if (!isAdmin) return;
    dispatch(openForm(tx));
  };

  if (!transactions.length) {
    return (
      <div className='card'>
        <div className='empty-state'>
          <p className='empty-state-title'>No rows match</p>
          <p className='empty-state-hint'>
            Loosen filters or add a transaction.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className='card table-shell'>
      <div className='table-scroll'>
        <table className='data-table'>
          <thead>
            <tr>
              <th>Date</th>
              <th>Details</th>
              <th>Category</th>
              <th>Type</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th style={{ textAlign: 'right' }}> </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => {
              const cat = CATEGORIES[tx.category] || CATEGORIES.Other;
              return (
                <tr key={tx.id}>
                  <td className='td-date'>
                    {new Date(tx.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td>
                    <div className='td-desc-block'>
                      <span className='td-desc'>{tx.description}</span>
                      {tx.note && <span className='td-note'>{tx.note}</span>}
                    </div>
                  </td>
                  <td>
                    <span
                      className='cat-pill'
                      style={{ background: cat.bg, color: cat.color }}
                    >
                      <span
                        className='cat-pill-dot'
                        style={{ background: cat.color }}
                      />
                      {tx.category}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`type-pill ${tx.type === 'income' ? 'type-pill--in' : 'type-pill--out'}`}
                    >
                      {tx.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td
                    className={tx.type === 'income' ? 'amt-in' : 'amt-out'}
                    style={{ textAlign: 'right' }}
                  >
                    {tx.type === 'income' ? '+' : '−'}
                    {formatINR(tx.amount, { maximumFractionDigits: 0 })}
                  </td>
                  <td>
                    <div className='row-actions'>
                      <button
                        type='button'
                        className={`link-action ${!isAdmin ? 'link-action--disabled' : ''}`}
                        onClick={() => handleEdit(tx)}
                        data-tooltip-id='row-action-tip'
                        data-tooltip-content={!isAdmin ? VIEWER_TIP : undefined}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type='button'
                        className={`link-action link-action--danger ${!isAdmin ? 'link-action--disabled' : ''}`}
                        onClick={() => isAdmin && setConfirmId(tx.id)}
                        data-tooltip-id='row-action-tip'
                        data-tooltip-content={!isAdmin ? VIEWER_TIP : undefined}
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className='table-foot'>
        {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}{' '}
        shown
      </div>

      <Tooltip id='row-action-tip' place='top' />

      <ConfirmModal
        isOpen={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={handleDelete}
        title='Delete transaction'
        message='This action cannot be undone. The transaction will be permanently removed.'
        confirmLabel='Delete'
        danger
      />
    </div>
  );
}
