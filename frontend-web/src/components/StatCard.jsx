import { ArrowDownLeft, ArrowUpRight, Scale, Users } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { graphUp, graphDown } from '../assets';

export const StatCard = ({
  title,
  amount,
  type = 'get', // 'get' | 'give' | 'net' | 'count'
  subtitle = '',
  graph,
}) => {
  const isGet = type === 'get';
  const isGive = type === 'give';
  const isNet = type === 'net';
  const isCount = type === 'count';

  let colorClasses = {
    text: 'text-[#059669] dark:text-[#34D399]',
    bg: 'bg-[#D1FAE5] dark:bg-[#064E3B]',
    iconBg: 'bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399]',
    borderAccent: 'border-l-[#059669] dark:border-l-[#34D399]',
  };

  if (isGive) {
    colorClasses = {
      text: 'text-[#E11D48] dark:text-[#FB7185]',
      bg: 'bg-[#FFE4E6] dark:bg-[#881337]',
      iconBg: 'bg-[#FFE4E6] dark:bg-[#881337] text-[#E11D48] dark:text-[#FB7185]',
      borderAccent: 'border-l-[#E11D48] dark:border-l-[#FB7185]',
    };
  } else if (isNet) {
    const isPositive = amount >= 0;
    colorClasses = {
      text: isPositive
        ? 'text-[#059669] dark:text-[#34D399]'
        : 'text-[#E11D48] dark:text-[#FB7185]',
      bg: isPositive
        ? 'bg-[#D1FAE5] dark:bg-[#064E3B]'
        : 'bg-[#FFE4E6] dark:bg-[#881337]',
      iconBg: 'bg-[#F1F5F9] dark:bg-[#334155] text-[#475569] dark:text-[#94A3B8]',
      borderAccent: isPositive
        ? 'border-l-[#059669] dark:border-l-[#34D399]'
        : 'border-l-[#E11D48] dark:border-l-[#FB7185]',
    };
  } else if (isCount) {
    colorClasses = {
      text: 'text-[#0F172A] dark:text-[#F8FAFC]',
      bg: 'bg-[#E0F2FE] dark:bg-[#075985]',
      iconBg: 'bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8]',
      borderAccent: 'border-l-[#0EA5E9] dark:border-l-[#38BDF8]',
    };
  }

  // Determine graph background image (matching mobile app)
  const cardGraph = graph !== undefined
    ? graph
    : isGet
      ? graphUp
      : isGive
        ? graphDown
        : isNet
          ? (amount >= 0 ? graphUp : graphDown)
          : null;

  const Icon = isGet ? ArrowUpRight : isGive ? ArrowDownLeft : isCount ? Users : Scale;

  return (
    <div
      className={`relative overflow-hidden p-5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs flex flex-col justify-between border-l-4 ${colorClasses.borderAccent} group transition-all`}
    >
      {/* Background Chart Graph (matching mobile app) */}
      {cardGraph && (
        <img
          src={cardGraph}
          alt=""
          aria-hidden="true"
          className="absolute right-0 bottom-0 w-full h-[75%] object-cover object-bottom pointer-events-none select-none opacity-20 dark:opacity-25 group-hover:opacity-90 transition-opacity"
        />
      )}
      {/* Card Header Content */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <Icon className={`w-8 h-8 ${colorClasses.text}`} />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
          {title}
        </span>
      </div>

      {/* Card Amount Content */}
      <div className="relative z-10 mt-3">
        <h2 className={`text-2xl sm:text-3xl font-bold tabular-nums ${colorClasses.text}`}>
          {isNet && amount > 0 && '+'}
          {isNet && amount < 0 && '-'}
          {isCount && amount >= 0 && ''}
          {!isCount ? formatCurrency(Math.abs(amount)) : amount}
        </h2>
        {subtitle && (
          <p className="text-[11px] text-[#94A3B8] mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
