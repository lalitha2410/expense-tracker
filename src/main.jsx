import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router-dom';
import { store } from './store/index.js';
import App from './App.jsx';
import Loader from './components/common/loader.jsx';

const Dashboard = lazy(() => import('./pages/dashboard.jsx'));
const Transactions = lazy(() => import('./pages/transactions.jsx'));
const NotFound = lazy(() => import('./pages/not-found.jsx'));

import './index.css';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route
        index
        element={
          <Suspense fallback={<Loader />}>
            <Dashboard />
          </Suspense>
        }
      />
      <Route
        path='/transactions'
        element={
          <Suspense fallback={<Loader />}>
            <Transactions />
          </Suspense>
        }
      />
      <Route
        path='*'
        element={
          <Suspense fallback={<Loader />}>
            <NotFound />
          </Suspense>
        }
      />
    </Route>,
  ),
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
