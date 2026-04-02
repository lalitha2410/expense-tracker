# Expense Tracker

A clean and interactive finance dashboard built to help users track their spending, manage transactions, and understand their financial habits. This project focuses on a smooth user experience with real-time updates and helpful data visualizations.

---

## Tech Stack

- **Frontend**: React 19 with Vite.
- **State Management**: Redux Toolkit to handle transactions, filters, and UI states (like dark mode and roles).
- **Charts**: Recharts for responsive and interactive data visualizations.
- **Styling**: CSS with a custom design system (no heavy frameworks, just clean CSS).

## Demo URL

https://zorvyn-task.vercel.app/

## Local Setup

Follow these steps to get the project running on your machine:

1. **Clone the repository** (or download the source).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser**: Go to `http://localhost:3000` to see the dashboard.

## Core Features

### 1. Dashboard Overview

The main screen gives you a high-level view of your finances:

- **Summary Cards**: Instantly see your Total Balance, Income, and Expenses.
- **Balance Trend**: An area chart showing how your balance has changed over time.
- **Spending Breakdown**: A pie chart that categorizes your expenses so you know where your money goes.
- **Insights**: Quickly understand your spending patterns, savings rate, largest transactions, and monthly income vs expense trends at a glance.
- **Recent Activity**: A quick look at your last six transactions.

### 2. Transaction Management

Go to the **Transactions** page for full control over your data:

- **Full List**: View all transactions in a clean, sortable table.
- **Smart Filtering**: Filter by type (Income/Expense), category, or date range (e.g., last 30 days).
- **Quick Search**: Find specific transactions by searching for descriptions.
- **Manage Data**: Add new entries, edit existing ones, or delete mistakes (Admin access required).

### 3. Role-Based UI

The app simulates different user levels to show how permissions work:

- **Viewer**: Can see all data and charts but cannot add, edit, export, or delete anything.
- **Admin**: Has full power to manage transactions and export data.
- _You can switch roles anytime using the toggle in the side navigation._

## Optional Enhancements Included

- **Dark Mode**: A premium dark theme is active by default. You can toggle between light and dark modes, and your preference is saved.
- **Data Persistence**: All your transactions and settings are saved to `localStorage`, so your data stays there even if you refresh the page.
- **CSV Export**: Admins can download the current list of transactions as a CSV file for use in Excel or other tools.
- **Micro-Animations**: Smooth transitions and entrance animations make the interface feel "alive" and responsive.
- **Mobile Friendly**: The dashboard layout adapts to different screen sizes, with a dedicated mobile navigation menu.

## Project Structure

- `src/components`: UI building blocks divided by feature (Dashboard, Transactions, Insights).
- `src/store`: Redux logic and slices for state management.
- `src/pages`: Main view components for routing.
- `src/styles`: CSS files for different parts of the app.
- `src/utils`: Helper functions for filtering, formatting currency (INR), and exporting data.
