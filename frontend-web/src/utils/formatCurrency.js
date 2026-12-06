/**
 * Currency and Date formatting utilities for KhataApp
 */

/**
 * Format a number to Indian Rupee (INR) format e.g. ₹12,500
 * @param {number|string} amount
 * @param {boolean} showSymbol
 * @returns {string}
 */
export const formatCurrency = (amount, showSymbol = true) => {
  const numericAmount = Number(amount) || 0;
  
  // Format using Indian Numbering system (Lakhs & Crores)
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.abs(numericAmount));

  return showSymbol ? `₹${formatted}` : formatted;
};

/**
 * Format date to a readable string (e.g. "19 Nov 2026, 02:30 PM" or "19 Nov 2026")
 * @param {string|Date} dateStr
 * @param {boolean} includeTime
 * @returns {string}
 */
export const formatDate = (dateStr, includeTime = false) => {
  if (!dateStr) return 'N/A';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return 'N/A';

  const options = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(includeTime ? { hour: '2-digit', minute: '2-digit', hour12: true } : {}),
  };

  return new Intl.DateTimeFormat('en-IN', options).format(d);
};

/**
 * Human-friendly relative date string (e.g. "Today", "Yesterday", "3 days ago")
 * @param {string|Date} dateStr
 * @returns {string}
 */
export const formatRelativeDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Check if same calendar day
    if (date.getDate() === now.getDate()) return 'Today';
    return 'Yesterday';
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  }
  return formatDate(dateStr, false);
};
