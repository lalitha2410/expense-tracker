import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import Navbar from '../common/navbar';
import TransactionModal from '../transactions/transaction-modal';

function Layout({ children }) {
  const darkMode = useSelector((state) => state.ui.darkMode);
  const isFormOpen = useSelector((state) => state.transactions.isFormOpen);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light',
    );
  }, [darkMode]);

  return (
    <div className='app-shell'>
      <Toaster position='top-center' />

      <header className='container large-container sticky'>
        <Navbar />
      </header>

      <main className='app-main'>{children}</main>

      {isFormOpen && <TransactionModal />}
    </div>
  );
}

export default Layout;
