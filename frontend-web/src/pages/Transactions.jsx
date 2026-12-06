import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Search,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  Receipt,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { TransactionItem } from '../components/TransactionItem';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EntryModal } from '../components/EntryModal';

export const Transactions = () => {
  const { unsettledTransactions, settleTransaction, getPersonById } = useData();
  const { onOpenEntryModal } = useOutletContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'get' | 'give'
  const [settleCandidate, setSettleCandidate] = useState(null);
  const [entryToEdit, setEntryToEdit] = useState(null);

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return unsettledTransactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) {
        return false;
      }

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const pid = tx.personId?._id || tx.personId;
        const person = getPersonById(pid) || (typeof tx.personId === 'object' ? tx.personId : null);
        const personName = person?.name?.toLowerCase() || '';
        const note = tx.note?.toLowerCase() || '';
        const amountStr = String(tx.amount || '');

        return personName.includes(q) || note.includes(q) || amountStr.includes(q);
      }

      return true;
    });
  }, [unsettledTransactions, typeFilter, searchQuery, getPersonById]);

  const handleConfirmSettle = async () => {
    if (settleCandidate) {
      await settleTransaction(settleCandidate._id);
      setSettleCandidate(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            All Unsettled Transactions
          </h1>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
            Master ledger of all pending credit and debit entries.
          </p>
        </div>

        <button
          onClick={() => onOpenEntryModal()}
          className="px-4 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search by customer name, note, or amount..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E2E8F0] dark:border-[#334155]">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                typeFilter === 'all'
                  ? 'bg-[#0EA5E9] text-white'
                  : 'bg-[#F1F5F9] dark:bg-[#334155] text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]'
              }`}
            >
              All Types ({unsettledTransactions.length})
            </button>

            <button
              onClick={() => setTypeFilter('get')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                typeFilter === 'get'
                  ? 'bg-[#059669] text-white'
                  : 'bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399]'
              }`}
            >
              <ArrowDownLeft className="w-3.5 h-3.5" />
              <span>You Will Get</span>
            </button>

            <button
              onClick={() => setTypeFilter('give')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                typeFilter === 'give'
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-[#FFE4E6] dark:bg-[#881337] text-[#E11D48] dark:text-[#FB7185]'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>You Will Give</span>
            </button>
          </div>

          <div className="text-xs text-[#94A3B8]">
            Showing <strong className="text-[#0F172A] dark:text-[#F8FAFC]">{filteredTransactions.length}</strong> entries
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-2">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((tx) => (
            <TransactionItem
              key={tx._id}
              transaction={tx}
              onSettle={(item) => setSettleCandidate(item)}
              onEdit={(item) => setEntryToEdit(item)}
            />
          ))
        ) : (
          <div className="p-8 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-center space-y-2 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] dark:bg-[#334155] text-[#94A3B8] mx-auto flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              No transactions found
            </h3>
            <p className="text-xs text-[#94A3B8] max-w-sm mx-auto">
              No entries match the selected filters.
            </p>
          </div>
        )}
      </div>

      {/* Settle Dialog */}
      <ConfirmDialog
        isOpen={Boolean(settleCandidate)}
        onClose={() => setSettleCandidate(null)}
        onConfirm={handleConfirmSettle}
        title="Confirm Settlement"
        message={`Mark this entry of ₹${settleCandidate?.amount?.toLocaleString('en-IN')} as settled?`}
        confirmText="Mark Settled"
        type="info"
      />

      {/* Edit Entry Dialog */}
      <EntryModal
        isOpen={Boolean(entryToEdit)}
        onClose={() => setEntryToEdit(null)}
        entryToEdit={entryToEdit}
      />
    </div>
  );
};

export default Transactions;
