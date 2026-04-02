import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Tooltip } from 'react-tooltip';
import { openForm } from '../../store/slices/transactionsSlice';
import { useExportCSV } from '../../utils/hooks/useExportCSV';
import { VIEWER_TIP } from '../../utils/constants';
import { ArrowDown, ArrowRightFromLine, ArrowUp, Menu } from 'lucide-react';

export default function QuickActions() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.ui.role);
  const isAdmin = role === 'admin';
  const exportCSV = useExportCSV();

  const handleOpenForm = (type) => {
    if (!isAdmin) return;
    dispatch(openForm({ type }));
  };

  return (
    <div className='qa-wrap'>
      <h1 className='page-title'>Quick actions</h1>
      <div className='qa-grid'>
        <button
          className={`qa-card qa-expense ${!isAdmin ? 'qa-disabled' : ''}`}
          onClick={() => handleOpenForm('expense')}
          data-tooltip-id='viewer-tip'
          data-tooltip-content={!isAdmin ? VIEWER_TIP : undefined}
          disabled={!isAdmin}
        >
          <ArrowDown className='qa-icon' size={16} />
          <span>Add expense</span>
        </button>

        <button
          className={`qa-card qa-income ${!isAdmin ? 'qa-disabled' : ''}`}
          onClick={() => handleOpenForm('income')}
          data-tooltip-id='viewer-tip'
          data-tooltip-content={!isAdmin ? VIEWER_TIP : undefined}
          disabled={!isAdmin}
        >
          <ArrowUp className='qa-icon' size={16} />
          <span>Add income</span>
        </button>

        <Link to='/transactions' className='qa-card qa-txn'>
          <Menu className='qa-icon' size={16} />
          <span>View All Transactions</span>
        </Link>

        <button
          className={`qa-card qa-export ${!isAdmin ? 'qa-disabled' : ''}`}
          onClick={isAdmin ? exportCSV : undefined}
          data-tooltip-id='viewer-tip'
          data-tooltip-content={!isAdmin ? VIEWER_TIP : undefined}
          disabled={!isAdmin}
        >
          <ArrowRightFromLine className='qa-icon' size={16} />
          <span>Export CSV</span>
        </button>
      </div>

      {!isAdmin && (
        <p className='qa-viewer'>
          Viewer mode — Admin required to add/export transactions
        </p>
      )}

      <Tooltip id='viewer-tip' place='bottom' />
    </div>
  );
}
