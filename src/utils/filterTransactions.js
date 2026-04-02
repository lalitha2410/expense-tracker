export function filterTransactions(items, filters) {
  let result = [...items];

  if (filters.dateRange !== 'all') {
    const now = new Date();
    const cutoff = new Date();
    if (filters.dateRange === '7d') cutoff.setDate(now.getDate() - 7);
    else if (filters.dateRange === '30d') cutoff.setDate(now.getDate() - 30);
    else if (filters.dateRange === '90d') cutoff.setDate(now.getDate() - 90);
    else if (filters.dateRange === '6m') cutoff.setMonth(now.getMonth() - 6);
    result = result.filter((t) => new Date(t.date) >= cutoff);
  }

  if (filters.type !== 'All') {
    result = result.filter((t) => t.type === filters.type.toLowerCase());
  }

  if (filters.category !== 'All') {
    result = result.filter((t) => t.category === filters.category);
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.amount.toString().includes(q),
    );
  }

  result.sort((a, b) => {
    if (filters.sortBy === 'date') {
      return filters.sortOrder === 'desc'
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date);
    }
    if (filters.sortBy === 'amount') {
      return filters.sortOrder === 'desc'
        ? b.amount - a.amount
        : a.amount - b.amount;
    }
    if (filters.sortBy === 'description') {
      return filters.sortOrder === 'desc'
        ? b.description.localeCompare(a.description)
        : a.description.localeCompare(b.description);
    }
    return 0;
  });

  return result;
}

export function summarizeTransactions(items) {
  const income = items
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const expenses = items
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
  return { income, expenses, balance, savingsRate };
}
