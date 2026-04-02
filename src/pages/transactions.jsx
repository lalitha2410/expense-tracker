import { useSelector } from 'react-redux';
import { Tooltip } from 'react-tooltip';
import toast from 'react-hot-toast';
import { useExportCSV } from '../utils/hooks/useExportCSV';
import TransactionFilters from '../components/transactions/transaction-filters';
import TransactionTable from '../components/transactions/transaction-table';
import AddTransactionDropdown from '../components/transactions/add-transaction-dropdown';
import { VIEWER_TIP } from '../utils/constants';
import '../styles/pages/transactions.css';

export default function Transactions() {
  const role = useSelector((state) => state.ui.role);
  const isAdmin = role === 'admin';
  const exportCSV = useExportCSV();

  const handleExport = () => {
    if (!isAdmin) {
      toast.error('Admin role required to export.');
      return;
    }
    exportCSV();
  };

  return (
    <div className='page'>
      <header className='page-head page-transactions-head'>
        <div>
          <h1 className='page-title'>Transactions</h1>
          <p className='page-lead'>
            A full record of every income and expense.
          </p>
        </div>
        <div className='page-transactions-actions'>
          <button
            type='button'
            className={`btn btn-outline btn-sm ${!isAdmin ? 'btn-viewer-disabled' : ''}`}
            onClick={handleExport}
            data-tooltip-id='viewer-page-tip'
            data-tooltip-content={!isAdmin ? VIEWER_TIP : undefined}
          >
            Export CSV
          </button>
          {isAdmin ? <AddTransactionDropdown /> : null}
        </div>
      </header>

      <TransactionFilters />
      <TransactionTable />
      <Tooltip id='viewer-page-tip' place='bottom' />
    </div>
  );
}
