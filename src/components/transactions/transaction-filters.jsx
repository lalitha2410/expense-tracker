import { useDispatch, useSelector } from 'react-redux';
import { setFilter, resetFilters } from '../../store/slices/transactionsSlice';
import { CATEGORIES } from '../../data/categories';
import { Search, X } from 'lucide-react';

const ALL_CATEGORIES = ['All', ...Object.keys(CATEGORIES)];

export default function TransactionFilters() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.transactions.filters);

  const set = (key, value) => dispatch(setFilter({ key, value }));

  const typePills = [
    { value: 'All', label: 'All' },
    { value: 'Income', label: 'Income' },
    { value: 'Expense', label: 'Expense' },
  ];

  return (
    <div className='tx-filters'>
      <div className='tx-filters-row tx-filters-row--primary'>
        <div className='filter-pill-group' role='group'>
          {typePills.map((p) => (
            <button
              key={p.value}
              type='button'
              className={`filter-pill${filters.type === p.value ? ' filter-pill--active' : ''}`}
              onClick={() => set('type', p.value)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className='search-field'>
          <Search className='search-field-icon' size={16} strokeWidth={2} />
          <input
            className='search-field-input'
            type='search'
            placeholder='Search description, category, amount…'
            value={filters.search}
            onChange={(e) => set('search', e.target.value)}
            autoComplete='off'
          />
          {filters.search && (
            <button
              type='button'
              className='search-clear'
              onClick={() => set('search', '')}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className='tx-filters-row tx-filters-row--controls'>
        <select
          className='tx-select'
          value={filters.category}
          onChange={(e) => set('category', e.target.value)}
        >
          {ALL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'All categories' : c}
            </option>
          ))}
        </select>

        <select
          className='tx-select'
          value={filters.dateRange}
          onChange={(e) => set('dateRange', e.target.value)}
        >
          <option value='all'>All time</option>
          <option value='7d'>Last 7 days</option>
          <option value='30d'>Last 30 days</option>
          <option value='90d'>Last 90 days</option>
          <option value='6m'>Last 6 months</option>
        </select>

        <select
          className='tx-select'
          value={filters.sortBy}
          onChange={(e) => set('sortBy', e.target.value)}
        >
          <option value='date'>Sort by date</option>
          <option value='amount'>Sort by amount</option>
          <option value='description'>Sort by name</option>
        </select>

        <button
          type='button'
          className='tx-select tx-select--btn'
          onClick={() =>
            set('sortOrder', filters.sortOrder === 'desc' ? 'asc' : 'desc')
          }
        >
          {filters.sortOrder === 'desc'
            ? 'Order: descending'
            : 'Order: ascending'}
        </button>

        <button
          type='button'
          className='btn btn-ghost btn-sm tx-filters-reset'
          onClick={() => dispatch(resetFilters())}
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
