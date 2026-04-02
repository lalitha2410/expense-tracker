import { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { ChevronDown } from 'lucide-react';
import { openForm } from '../../store/slices/transactionsSlice';

export default function AddTransactionDropdown() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target))
        setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (type) => {
    setOpen(false);
    dispatch(openForm({ type }));
  };

  return (
    <div className='add-tx-dropdown' ref={rootRef}>
      <button
        type='button'
        className='btn btn-primary btn-sm add-tx-dropdown__trigger'
        onClick={() => setOpen((v) => !v)}
      >
        Add
        <ChevronDown />
      </button>
      {open ? (
        <div className='add-tx-dropdown__menu' role='menu'>
          <button
            type='button'
            className='add-tx-dropdown__item add-tx-dropdown__item--expense'
            role='menuitem'
            onClick={() => pick('expense')}
          >
            Add expense
          </button>
          <button
            type='button'
            className='add-tx-dropdown__item add-tx-dropdown__item--income'
            role='menuitem'
            onClick={() => pick('income')}
          >
            Add income
          </button>
        </div>
      ) : null}
    </div>
  );
}
