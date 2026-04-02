import '../styles/pages/dashboard.css';
import SummaryCards from '../components/dashboard/summary-cards';
import QuickActions from '../components/dashboard/quick-actions';
import BalanceTrendChart from '../components/dashboard/balance-trend-chart';
import SpendingBreakdownChart from '../components/dashboard/spending-breakdown-chart';
import RecentTransactions from '../components/dashboard/recent-transactions';
import {
  InsightCards,
  MonthlyComparisonChart,
  TopCategoriesChart,
} from '../components/insights/insights-charts';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className='page page-dashboard'>
      <QuickActions />

      <div className='dash-block'>
        <h1 className='page-title'>Overview</h1>
        <SummaryCards />
      </div>

      <div className='dash-block'>
        <div className='grid-2 grid-2--charts'>
          <BalanceTrendChart />
          <SpendingBreakdownChart />
        </div>
      </div>

      <div className='dash-block'>
        <h1 className='page-title'>Insights</h1>
        <InsightCards />
      </div>

      <div className='dash-block'>
        <div className='grid-2 grid-2--charts'>
          <MonthlyComparisonChart />
          <TopCategoriesChart />
        </div>
      </div>

      <div className='dash-block'>
        <div className='flex justify-between items-center'>
          <div className='flex flex-column'>
            <h1 className='page-title'>Recent Transactions</h1>
            <p className='recent-sub'>Latest six movements</p>
          </div>
          <Link to='/transactions' className='btn btn-outline btn-sm'>
            All transactions
          </Link>
        </div>
        <RecentTransactions />
      </div>
    </div>
  );
}
