import { Link } from 'react-router-dom';
import { Phone, ChevronRight, MapPin, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

export const PersonCard = ({ person }) => {
  const isPositive = person.netBalance > 0;
  const isNegative = person.netBalance < 0;
  const isSettled = person.netBalance === 0;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs flex flex-col justify-between hover:border-[#CBD5E1] dark:hover:border-[#475569] transition-colors">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/app/persons/${person._id}`}
            className="flex items-center gap-3 min-w-0"
          >
            <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center font-bold text-sm flex-shrink-0">
              {person.profileImage?.url ? (
                <img
                  src={person.profileImage.url}
                  alt={person.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                person.name.charAt(0)
              )}
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#0EA5E9] dark:hover:text-[#38BDF8] transition-colors truncate">
                {person.name}
              </h3>
              {person.phone && (
                <p className="text-xs text-[#94A3B8] flex items-center gap-1 mt-0.5">
                  <Phone className="w-3 h-3 text-[#94A3B8]" />
                  <span>{person.phone}</span>
                </p>
              )}
            </div>
          </Link>
        </div>

        {person.address && (
          <p className="text-xs text-[#94A3B8] flex items-center gap-1 mt-2.5 truncate">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{person.address}</span>
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between">
        {isPositive && (
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase text-[#059669] dark:text-[#34D399]">
              You Will Get
            </span>
            <span className="text-sm font-bold tabular-nums text-[#059669] dark:text-[#34D399]">
              {formatCurrency(person.netBalance)}
            </span>
          </div>
        )}

        {isNegative && (
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase text-[#E11D48] dark:text-[#FB7185]">
              You Will Give
            </span>
            <span className="text-sm font-bold tabular-nums text-[#E11D48] dark:text-[#FB7185]">
              {formatCurrency(Math.abs(person.netBalance))}
            </span>
          </div>
        )}

        {isSettled && (
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#F1F5F9] dark:bg-[#334155] text-[#94A3B8] text-xs font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399]" />
            <span>Settled (₹0)</span>
          </div>
        )}

        <Link
          to={`/app/persons/${person._id}`}
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
          title="Open person ledger"
        >
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default PersonCard;
