import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
  addTransaction,
  updateTransaction,
  closeForm,
} from '../../store/slices/transactionsSlice';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../data/categories';
import Modal from '../common/modal';

const DEFAULT_FORM = {
  description: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  note: '',
};

function validate(form) {
  if (!form.description.trim()) return 'Description is required.';
  if (form.description.trim().length < 3)
    return 'Description must be at least 3 characters.';
  if (!form.amount) return 'Amount is required.';
  if (parseFloat(form.amount) <= 0) return 'Amount must be greater than 0.';
  if (!form.date) return 'Date is required.';
  if (new Date(form.date) > new Date()) return 'Date cannot be in the future.';
  return null;
}

export default function TransactionModal() {
  const dispatch = useDispatch();
  const selected = useSelector((s) => s.transactions.selectedTransaction);
  const defaults = useSelector((s) => s.transactions.newTransactionDefaults);
  const session = useSelector((s) => s.transactions.formSessionId);

  const type = selected?.type ?? defaults?.type ?? 'expense';
  const categories =
    type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const [form, setForm] = useState({
    ...DEFAULT_FORM,
    category: categories[0],
    ...(selected ?? {}),
    amount: selected ? String(selected.amount) : '',
    type,
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const title = selected
    ? 'Edit transaction'
    : type === 'income'
      ? 'Add income'
      : 'Add expense';

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validate(form);
    if (error) {
      toast.error(error);
      return;
    }
    const payload = { ...form, amount: parseFloat(form.amount) };
    dispatch(
      selected
        ? updateTransaction({ ...payload, id: selected.id })
        : addTransaction(payload),
    );
    toast.success(
      selected
        ? 'Transaction updated.'
        : `${type === 'income' ? 'Income' : 'Expense'} added.`,
    );
    dispatch(closeForm());
  };

  return (
    <Modal
      key={selected ? `edit-${selected.id}` : `new-${session}`}
      isOpen
      onClose={() => dispatch(closeForm())}
      title={title}
    >
      <form onSubmit={handleSubmit} className='tx-form'>
        <div className='form-field'>
          <label htmlFor='tx-desc'>Description</label>
          <input
            id='tx-desc'
            className='input-base'
            type='text'
            placeholder='e.g. Rent, Invoice payment'
            value={form.description}
            onChange={set('description')}
          />
        </div>

        <div className='form-grid-2'>
          <div className='form-field'>
            <label htmlFor='tx-amt'>Amount (INR)</label>
            <input
              id='tx-amt'
              className='input-base'
              type='number'
              placeholder='0'
              min='1'
              step='1'
              value={form.amount}
              onChange={set('amount')}
            />
          </div>
          <div className='form-field'>
            <label htmlFor='tx-date'>Date</label>
            <input
              id='tx-date'
              className='input-base'
              type='date'
              value={form.date}
              onChange={set('date')}
            />
          </div>
        </div>

        <div className='form-field'>
          <label htmlFor='tx-cat'>Category</label>
          <select
            id='tx-cat'
            className='input-base'
            value={form.category}
            onChange={set('category')}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className='form-field'>
          <label htmlFor='tx-note'>Note (optional)</label>
          <input
            id='tx-note'
            className='input-base'
            type='text'
            placeholder='Context you might need later'
            value={form.note}
            onChange={set('note')}
          />
        </div>

        <div className='form-actions'>
          <button
            type='button'
            className='btn btn-outline'
            onClick={() => dispatch(closeForm())}
          >
            Cancel
          </button>
          <button type='submit' className='btn btn-primary'>
            {selected ? 'Save changes' : title}
          </button>
        </div>
      </form>
    </Modal>
  );
}
