import { useMemo, useCallback } from 'react';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { filterTransactions } from '../../utils/filterTransactions';

export function useExportCSV() {
  const items = useSelector((state) => state.transactions.items);
  const filters = useSelector((state) => state.transactions.filters);
  const role = useSelector((state) => state.ui.role);

  const rows = useMemo(
    () => filterTransactions(items, filters),
    [items, filters],
  );

  return useCallback(() => {
    if (role !== 'admin') {
      toast.error('Admin role required to export.');
      return;
    }

    const headers = [
      'Date',
      'Description',
      'Category',
      'Type',
      'Amount_INR',
      'Note',
    ];
    const body = rows.map((t) => [
      t.date,
      `"${t.description.replace(/"/g, '""')}"`,
      t.category,
      t.type,
      String(Math.round(t.amount)),
      `"${(t.note || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...body.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fintrack_transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [rows, role]);
}
