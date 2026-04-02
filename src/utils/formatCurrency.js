export function formatINR(amount, options = {}) {
  const { compact = false, maximumFractionDigits = 0 } = options;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    notation: compact ? 'compact' : 'standard',
    maximumFractionDigits,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatAxisINR(v) {
  if (v >= 100000)
    return `₹${(v / 100000).toFixed(Number.isInteger(v / 100000) ? 0 : 1)}L`;
  if (v >= 1000) return `₹${Math.round(v / 1000)}k`;
  return `₹${v}`;
}
