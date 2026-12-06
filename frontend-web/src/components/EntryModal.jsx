import { useState } from 'react';
import { X, ArrowDownLeft, ArrowUpRight, Calendar, FileText, Check, Users } from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/formatCurrency';

const EntryModalForm = ({ onClose, initialPersonId, entryToEdit }) => {
  const { persons, addTransaction, updateTransaction } = useData();

  const [personId, setPersonId] = useState(() => {
    return entryToEdit?.personId?._id || entryToEdit?.personId || initialPersonId || persons[0]?._id || '';
  });
  const [type, setType] = useState(() => entryToEdit?.type || 'get');
  const [amount, setAmount] = useState(() => (entryToEdit?.amount ? String(entryToEdit.amount) : ''));
  const [note, setNote] = useState(() => entryToEdit?.note || '');
  const [date, setDate] = useState(() => {
    if (entryToEdit?.date) {
      return new Date(entryToEdit.date).toISOString().split('T')[0];
    }
    return new Date().toISOString().split('T')[0];
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!personId) {
      newErrors.personId = 'Please select a customer';
    }

    const numAmount = parseFloat(amount);
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      if (entryToEdit) {
        await updateTransaction(entryToEdit._id, {
          type,
          amount: numAmount,
          note: note.trim(),
          date,
        });
      } else {
        await addTransaction({
          personId,
          type,
          amount: numAmount,
          note: note.trim(),
          date,
        });
      }
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full max-w-md bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl shadow-xl overflow-hidden z-10">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] dark:border-[#334155]">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {entryToEdit ? 'Edit Entry' : 'Add New Entry'}
          </h3>
          <p className="text-xs text-[#94A3B8]">
            Record credit (Lena) or debit (Dena)
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {/* Type Selector (Flat Solid Buttons) */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            Transaction Type
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155]">
            <button
              type="button"
              onClick={() => setType('get')}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold text-xs transition-colors ${
                type === 'get'
                  ? 'bg-[#059669] text-white shadow-xs'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0] dark:hover:bg-[#475569]'
              }`}
            >
              <ArrowDownLeft className="w-3.5 h-3.5" />
              <span>You Will Get</span>
            </button>

            <button
              type="button"
              onClick={() => setType('give')}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold text-xs transition-colors ${
                type === 'give'
                  ? 'bg-[#E11D48] text-white shadow-xs'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0] dark:hover:bg-[#475569]'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>You Will Give</span>
            </button>
          </div>
        </div>

        {/* Customer Dropdown */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            Select Customer <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Users className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
            <select
              value={personId}
              onChange={(e) => {
                setPersonId(e.target.value);
                if (errors.personId) setErrors((prev) => ({ ...prev, personId: null }));
              }}
              disabled={Boolean(initialPersonId && !entryToEdit)}
              className={`w-full pl-10 pr-8 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border ${
                errors.personId
                  ? 'border-red-500'
                  : 'border-[#E2E8F0] dark:border-[#334155] focus:border-[#0EA5E9] dark:focus:border-[#38BDF8]'
              } text-[#0F172A] dark:text-[#F8FAFC] text-sm focus:outline-none transition-colors appearance-none`}
            >
              <option value="">-- Choose Customer --</option>
              {persons.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name} {p.phone ? `(${p.phone})` : ''}
                </option>
              ))}
            </select>
            <div className="absolute right-3.5 top-3 pointer-events-none text-[#94A3B8] text-xs">
              ▼
            </div>
          </div>
          {errors.personId && (
            <p className="text-xs text-red-500 mt-0.5">{errors.personId}</p>
          )}
        </div>

        {/* Amount Input */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
              Amount (₹) <span className="text-red-500">*</span>
            </label>
            {amount && !isNaN(Number(amount)) && (
              <span className="text-xs font-mono font-medium text-[#059669] dark:text-[#34D399]">
                {formatCurrency(amount)}
              </span>
            )}
          </div>
          <div className="relative">
            <span className="absolute left-3.5 top-2 font-bold text-[#94A3B8]">
              ₹
            </span>
            <input
              type="number"
              step="any"
              min="1"
              required
              placeholder="0"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount) setErrors((prev) => ({ ...prev, amount: null }));
              }}
              className={`w-full pl-8 pr-4 py-2 rounded-xl text-base font-bold tabular-nums bg-[#F8FAFC] dark:bg-[#334155] border ${
                errors.amount
                  ? 'border-red-500'
                  : 'border-[#E2E8F0] dark:border-[#334155] focus:border-[#0EA5E9] dark:focus:border-[#38BDF8]'
              } text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none transition-colors`}
            />
          </div>
          {errors.amount && (
            <p className="text-xs text-red-500 mt-0.5">{errors.amount}</p>
          )}
        </div>

        {/* Note / Description */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            Note / Description
          </label>
          <div className="relative">
            <FileText className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="e.g. 5 bags supply"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
            />
          </div>
        </div>

        {/* Date Input */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            Date
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E2E8F0] dark:border-[#334155]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-5 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50 ${
              type === 'get'
                ? 'bg-[#059669] hover:bg-[#047857]'
                : 'bg-[#E11D48] hover:bg-[#BE123C]'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{entryToEdit ? 'Update Entry' : 'Save Entry'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export const EntryModal = ({
  isOpen,
  onClose,
  initialPersonId = null,
  entryToEdit = null,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
      />
      <EntryModalForm
        key={entryToEdit?._id || initialPersonId || 'new'}
        onClose={onClose}
        initialPersonId={initialPersonId}
        entryToEdit={entryToEdit}
      />
    </div>
  );
};

export default EntryModal;
