import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, Edit2, Calendar } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import { useData } from '../context/DataContext';

export const TransactionItem = ({
  transaction,
  onSettle,
  onEdit,
  showPersonInfo = true,
}) => {
  const { getPersonById } = useData();
  const personId = transaction.personId?._id || transaction.personId;
  const person = getPersonById(personId) || (typeof transaction.personId === 'object' ? transaction.personId : null);

  const isGet = transaction.type === 'get';
  const personName = person?.name || 'Customer';
  const personAvatar = person?.profileImage?.url;

  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
      {/* Left: Customer Info / Note */}
      <div className="flex items-start gap-3 min-w-0">
        {showPersonInfo ? (
          <Link
            to={`/app/persons/${personId}`}
            className="flex-shrink-0"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center font-bold text-xs">
              {personAvatar ? (
                <img
                  src={personAvatar}
                  alt={personName}
                  className="w-full h-full object-cover"
                />
              ) : (
                personName.charAt(0)
              )}
            </div>
          </Link>
        ) : (
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              isGet
                ? 'bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399]'
                : 'bg-[#FFE4E6] dark:bg-[#881337] text-[#E11D48] dark:text-[#FB7185]'
            }`}
          >
            {isGet ? (
              <ArrowDownLeft className="w-4 h-4" />
            ) : (
              <ArrowUpRight className="w-4 h-4" />
            )}
          </div>
        )}

        <div className="min-w-0 flex-1">
          {showPersonInfo && (
            <Link
              to={`/app/persons/${personId}`}
              className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#0EA5E9] dark:hover:text-[#38BDF8] transition-colors truncate block"
            >
              {personName}
            </Link>
          )}

          <p className="text-xs text-[#475569] dark:text-[#94A3B8] truncate">
            {transaction.note || (isGet ? 'Credit given' : 'Debit taken')}
          </p>

          <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#94A3B8]">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(transaction.date || transaction.createdAt || transaction.transactionDate)}</span>
          </div>
        </div>
      </div>

      {/* Right: Amount & Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E2E8F0] dark:border-[#334155]">
        <div className="text-right">
          <span
            className={`text-base font-bold tabular-nums block ${
              isGet
                ? 'text-[#059669] dark:text-[#34D399]'
                : 'text-[#E11D48] dark:text-[#FB7185]'
            }`}
          >
            {isGet ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </span>
          <span
            className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md inline-block ${
              isGet
                ? 'text-[#059669] dark:text-[#34D399] bg-[#D1FAE5] dark:bg-[#064E3B]'
                : 'text-[#E11D48] dark:text-[#FB7185] bg-[#FFE4E6] dark:bg-[#881337]'
            }`}
          >
            {isGet ? 'You Will Get' : 'You Will Give'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {!transaction.isSettled ? (
            <>
              {onEdit && (
                <button
                  onClick={() => onEdit(transaction)}
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
                  title="Edit entry"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              )}

              {onSettle && (
                <button
                  onClick={() => onSettle(transaction)}
                  className="px-2.5 py-1 rounded-lg bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] hover:opacity-90 text-xs font-semibold flex items-center gap-1 transition-opacity"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Settle</span>
                </button>
              )}
            </>
          ) : (
            <div className="px-2 py-0.5 rounded-md bg-[#F1F5F9] dark:bg-[#334155] text-[#94A3B8] text-[11px] font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-[#059669] dark:text-[#34D399]" />
              <span>Settled</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
