import { useState, useMemo } from 'react';
import {
  Search,
  CheckCircle2,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { TransactionItem } from '../components/TransactionItem';
import { formatCurrency } from '../utils/formatCurrency';

export const SettledTransactions = () => {
  const { settledTransactions, getPersonById, refreshData, loading } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'get' | 'give'
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Compute settled statistics
  const stats = useMemo(() => {
    let totalGet = 0;
    let totalGive = 0;

    settledTransactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'get') {
        totalGet += amt;
      } else if (tx.type === 'give') {
        totalGive += amt;
      }
    });

    return {
      totalCount: settledTransactions.length,
      totalGet,
      totalGive,
      netTotal: totalGet - totalGive,
    };
  }, [settledTransactions]);

  // Filtered list
  const filteredTransactions = useMemo(() => {
    return settledTransactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) {
        return false;
      }

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const pid = tx.personId?._id || tx.personId;
        const person = getPersonById(pid) || (typeof tx.personId === 'object' ? tx.personId : null);
        const personName = person?.name?.toLowerCase() || '';
        const note = tx.note?.toLowerCase() || '';
        const amountStr = String(tx.amount || '');

        return personName.includes(q) || note.includes(q) || amountStr.includes(q);
      }

      return true;
    });
  }, [settledTransactions, typeFilter, searchQuery, getPersonById]);

  const handleRefresh = async () => {
    if (refreshData) {
      setIsRefreshing(true);
      try {
        await refreshData();
      } finally {
        setIsRefreshing(false);
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Settled Transactions
            </h1>
            <span className="px-2 py-0.5 rounded-md bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] font-bold text-xs">
              History
            </span>
          </div>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
            Permanent archive of all cleared credits and debits.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading || isRefreshing}
          className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#1E293B] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Sync Settled</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Total Settled Entries */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
              Total Cleared Entries
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-[#0F172A] dark:text-[#F8FAFC] mt-2 tabular-nums">
            {stats.totalCount}
          </div>
          <p className="text-[11px] text-[#94A3B8] mt-0.5">Completed transactions</p>
        </div>

        {/* Settled Receivables */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#059669] dark:text-[#34D399]">
              Settled Received
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-[#059669] dark:text-[#34D399] mt-2 tabular-nums">
            {formatCurrency(stats.totalGet)}
          </div>
          <p className="text-[11px] text-[#94A3B8] mt-0.5">Total credit received</p>
        </div>

        {/* Settled Payables */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#E11D48] dark:text-[#FB7185]">
              Settled Paid
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#FFE4E6] dark:bg-[#881337] text-[#E11D48] dark:text-[#FB7185] flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-[#E11D48] dark:text-[#FB7185] mt-2 tabular-nums">
            {formatCurrency(stats.totalGive)}
          </div>
          <p className="text-[11px] text-[#94A3B8] mt-0.5">Total debit paid</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search settled entries by customer name, note, or amount..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E2E8F0] dark:border-[#334155]">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${typeFilter === 'all'
                  ? 'bg-[#0EA5E9] text-white'
                  : 'bg-[#F1F5F9] dark:bg-[#334155] text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]'
                }`}
            >
              All Settled ({settledTransactions.length})
            </button>

            <button
              onClick={() => setTypeFilter('get')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${typeFilter === 'get'
                  ? 'bg-[#059669] text-white'
                  : 'bg-[#F1F5F9] dark:bg-[#334155] text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]'
                }`}
            >
              Received
            </button>

            <button
              onClick={() => setTypeFilter('give')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${typeFilter === 'give'
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-[#F1F5F9] dark:bg-[#334155] text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]'
                }`}
            >
              Paid
            </button>
          </div>

          <span className="text-xs text-[#94A3B8]">
            Showing {filteredTransactions.length} of {settledTransactions.length}
          </span>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-2">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((tx) => (
            <TransactionItem
              key={tx._id}
              transaction={tx}
              showPersonInfo={true}
            />
          ))
        ) : (
          <div className="p-8 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-center space-y-2 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] mx-auto flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              No Settled Transactions Found
            </h3>
            <p className="text-xs text-[#94A3B8] max-w-sm mx-auto">
              {searchQuery || typeFilter !== 'all'
                ? 'No settled entries matched your search criteria.'
                : 'Entries you mark as settled will be safely archived here for your permanent hisaab record.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettledTransactions;
