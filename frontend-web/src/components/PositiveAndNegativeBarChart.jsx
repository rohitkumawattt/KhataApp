import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { formatCurrency } from '../utils/formatCurrency';

// Month names constants outside component to avoid recreation
const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const FULL_MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Format Y-axis tick values (e.g., +₹10k, -₹5k, ₹0)
const formatYAxis = (val) => {
  if (val === 0) return '₹0';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '+';
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(1)}L`;
  if (abs >= 1000) return `${sign}₹${(abs / 1000).toFixed(0)}k`;
  return `${sign}₹${abs}`;
};

// Custom Tooltip component styled with site theme
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const dataItem = payload[0]?.payload;
    const getVal = dataItem?.get || 0;
    const giveVal = Math.abs(dataItem?.give || 0);
    const netVal = dataItem?.net || 0;

    return (
      <div className="p-3 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xl text-xs space-y-2 min-w-[200px]">
        <div className="font-bold text-[#0F172A] dark:text-[#F8FAFC] pb-1.5 border-b border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between">
          <span className="truncate pr-2">{dataItem?.fullLabel || label}</span>
          <span className="text-[10px] text-[#94A3B8] font-normal shrink-0">
            {dataItem?.count || 0} txn{dataItem?.count === 1 ? '' : 's'}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[#059669] dark:text-[#34D399]">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#059669] dark:bg-[#34D399]"></span>
              You Will Get:
            </span>
            <span className="font-bold font-mono tabular-nums">+{formatCurrency(getVal)}</span>
          </div>

          <div className="flex items-center justify-between text-[#E11D48] dark:text-[#FB7185]">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#E11D48] dark:bg-[#FB7185]"></span>
              You Will Give:
            </span>
            <span className="font-bold font-mono tabular-nums">-{formatCurrency(giveVal)}</span>
          </div>
        </div>

        <div className="pt-1.5 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between font-bold">
          <span className="text-[#475569] dark:text-[#94A3B8]">Net Inflow:</span>
          <span
            className={`font-mono tabular-nums ${
              netVal >= 0 ? 'text-[#059669] dark:text-[#34D399]' : 'text-[#E11D48] dark:text-[#FB7185]'
            }`}
          >
            {netVal >= 0 ? '+' : '-'}
            {formatCurrency(Math.abs(netVal))}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export const PositiveAndNegativeBarChart = () => {
  const { transactions } = useData();
  const { isDark, colors } = useTheme();

  // Time filter: 'month' (This Month by Weeks) | '6months' (Last 6 Months) | 'all' (All Data)
  const [timeRange, setTimeRange] = useState('month');

  // Process and aggregate chart data based on selected filter
  const { chartData, totals, periodInfo } = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();

    let result = [];
    let periodDesc = '';

    if (timeRange === 'month') {
      // 1. THIS MONTH: Break down by weeks up to the current week
      const currentMonthName = FULL_MONTH_NAMES[currentMonth];
      const maxWeekIndex = Math.min(4, Math.floor((currentDay - 1) / 7));
      const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

      // Create buckets for week 1 up to current week
      for (let i = 0; i <= maxWeekIndex; i++) {
        const startDay = i * 7 + 1;
        const endDay = i === 4 ? totalDaysInMonth : (i + 1) * 7;
        result.push({
          name: `Week ${i + 1}`,
          fullLabel: `Week ${i + 1} (${startDay} - ${endDay} ${currentMonthName})`,
          get: 0,
          give: 0,
          net: 0,
          count: 0,
        });
      }

      periodDesc = `${currentMonthName} ${currentYear} (Up to Week ${maxWeekIndex + 1})`;

      // Aggregate transactions in this current month
      (transactions || []).forEach((tx) => {
        const d = new Date(tx.date || tx.createdAt || tx.transactionDate);
        if (isNaN(d.getTime())) return;

        if (d.getFullYear() === currentYear && d.getMonth() === currentMonth) {
          const day = d.getDate();
          const wIndex = Math.min(maxWeekIndex, Math.floor((day - 1) / 7));
          const amt = Number(tx.amount) || 0;

          if (tx.type === 'get') {
            result[wIndex].get += amt;
          } else if (tx.type === 'give') {
            result[wIndex].give -= amt; // Negative for downward bar
          }
          result[wIndex].count += 1;
        }
      });
    } else if (timeRange === '6months' || timeRange === 'all') {
      // 2. 6 MONTHS or ALL DATA: Group by months
      let earliestDate = new Date(currentYear, currentMonth, 1);

      (transactions || []).forEach((tx) => {
        const d = new Date(tx.date || tx.createdAt || tx.transactionDate);
        if (!isNaN(d.getTime()) && d < earliestDate) {
          earliestDate = d;
        }
      });

      // Calculate number of months between earliest transaction and now
      const monthsDiff =
        (currentYear - earliestDate.getFullYear()) * 12 +
        (currentMonth - earliestDate.getMonth()) +
        1;

      // For '6months': at most 6 months (or whatever months have elapsed)
      // For 'all': all elapsed months
      const monthsCount =
        timeRange === '6months'
          ? Math.min(6, Math.max(2, monthsDiff))
          : Math.max(2, monthsDiff);

      for (let i = monthsCount - 1; i >= 0; i--) {
        const d = new Date(currentYear, currentMonth - i, 1);
        const y = d.getFullYear();
        const m = d.getMonth();
        const label = timeRange === 'all' && monthsCount > 12
          ? `${MONTH_NAMES[m]} '${String(y).slice(-2)}`
          : MONTH_NAMES[m];

        result.push({
          name: label,
          fullLabel: `${FULL_MONTH_NAMES[m]} ${y}`,
          year: y,
          month: m,
          get: 0,
          give: 0,
          net: 0,
          count: 0,
        });
      }

      periodDesc =
        timeRange === '6months'
          ? `Last ${result.length} Month${result.length === 1 ? '' : 's'} on record`
          : `All Time History (${result.length} Months)`;

      // Aggregate transactions into month buckets
      (transactions || []).forEach((tx) => {
        const d = new Date(tx.date || tx.createdAt || tx.transactionDate);
        if (isNaN(d.getTime())) return;

        const txYear = d.getFullYear();
        const txMonth = d.getMonth();

        const bucket = result.find((item) => item.year === txYear && item.month === txMonth);
        if (bucket) {
          const amt = Number(tx.amount) || 0;
          if (tx.type === 'get') {
            bucket.get += amt;
          } else if (tx.type === 'give') {
            bucket.give -= amt; // Negative for downward bar
          }
          bucket.count += 1;
        }
      });
    }

    // Compute net balance and total metrics for the selected view
    let totalGet = 0;
    let totalGive = 0;
    let totalTxCount = 0;

    result.forEach((item) => {
      item.net = item.get + item.give;
      totalGet += item.get;
      totalGive += Math.abs(item.give);
      totalTxCount += item.count;
    });

    return {
      chartData: result,
      totals: {
        totalGet,
        totalGive,
        netTotal: totalGet - totalGive,
        totalTxCount,
      },
      periodInfo: periodDesc,
    };
  }, [transactions, timeRange]);

  const hasData = totals.totalTxCount > 0;

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs space-y-4">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Cashflow & Balance Analytics
            </h3>
          </div>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] flex items-center gap-2">
            <span>{periodInfo} • Visualizing credit vs debit movements</span>
            {!hasData && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-medium">
                No entries in this period
              </span>
            )}
          </p>
        </div>

        {/* Filter Pills (This Month, Last 6 Months, All Data) */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F1F5F9] dark:bg-[#334155]/60 border border-[#E2E8F0] dark:border-[#334155] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setTimeRange('month')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              timeRange === 'month'
                ? 'bg-white dark:bg-[#1E293B] text-[#0EA5E9] dark:text-[#38BDF8] shadow-xs'
                : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
            }`}
          >
            This Month
          </button>

          <button
            type="button"
            onClick={() => setTimeRange('6months')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              timeRange === '6months'
                ? 'bg-white dark:bg-[#1E293B] text-[#0EA5E9] dark:text-[#38BDF8] shadow-xs'
                : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
            }`}
          >
            Last 6 Months
          </button>

          <button
            type="button"
            onClick={() => setTimeRange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              timeRange === 'all'
                ? 'bg-white dark:bg-[#1E293B] text-[#0EA5E9] dark:text-[#38BDF8] shadow-xs'
                : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
            }`}
          >
            All Data
          </button>
        </div>
      </div>

      {/* Mini Status Metric Chips for current view */}
      <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-[#E2E8F0] dark:border-[#334155]/70">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#059669] dark:bg-[#34D399]"></span>
          <span className="text-xs text-[#475569] dark:text-[#94A3B8]">You Will Get:</span>
          <span className="text-xs font-bold font-mono text-[#059669] dark:text-[#34D399] tabular-nums">
            +{formatCurrency(totals.totalGet)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] dark:text-[#FB7185] bg-[#E11D48]"></span>
          <span className="text-xs text-[#475569] dark:text-[#94A3B8]">You Will Give:</span>
          <span className="text-xs font-bold font-mono text-[#E11D48] dark:text-[#FB7185] tabular-nums">
            -{formatCurrency(totals.totalGive)}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:ml-auto">
          <span className="text-xs text-[#475569] dark:text-[#94A3B8]">Net Inflow:</span>
          <span
            className={`text-xs font-bold font-mono px-2 py-0.5 rounded-md tabular-nums ${
              totals.netTotal >= 0
                ? 'bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399]'
                : 'bg-[#FFE4E6] dark:bg-[#881337] text-[#E11D48] dark:text-[#FB7185]'
            }`}
          >
            {totals.netTotal >= 0 ? '+' : '-'}
            {formatCurrency(Math.abs(totals.netTotal))}
          </span>
        </div>
      </div>

      {/* Bar Chart Container */}
      <div className="w-full h-[320px] pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 15, left: -5, bottom: 5 }}
            barGap={4}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={colors.border}
            />

            <XAxis
              dataKey="name"
              stroke={colors.textSecondary}
              tick={{ fontSize: 12, fill: colors.textSecondary }}
              tickLine={false}
              axisLine={{ stroke: colors.border }}
            />

            <YAxis
              tickFormatter={formatYAxis}
              stroke={colors.textSecondary}
              tick={{ fontSize: 11, fill: colors.textSecondary }}
              tickLine={false}
              axisLine={{ stroke: colors.border }}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                fill: isDark ? 'rgba(51, 65, 85, 0.35)' : 'rgba(241, 245, 249, 0.65)',
              }}
            />

            {/* Zero Base Reference Line separating Positive (Credit) and Negative (Debit) */}
            <ReferenceLine
              y={0}
              stroke={colors.textMuted}
              strokeWidth={1.2}
            />

            {/* Positive Bar (Credit / You Will Get) -> Extends upwards */}
            <Bar
              dataKey="get"
              name="You Will Get"
              fill={colors.amountGet}
              radius={[4, 4, 0, 0]}
              maxBarSize={38}
            />

            {/* Negative Bar (Debit / You Will Give) -> Extends downwards */}
            <Bar
              dataKey="give"
              name="You Will Give"
              fill={colors.amountGive}
              radius={[0, 0, 4, 4]}
              maxBarSize={38}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend & Guide */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#334155]/70 text-[11px] text-[#94A3B8]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#059669] dark:bg-[#10B981]"></span>
            <span className="text-[#475569] dark:text-[#94A3B8] font-medium">
              Upper Bar: You Will Get (Credit)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#E11D48] dark:bg-[#FB7185]"></span>
            <span className="text-[#475569] dark:text-[#94A3B8] font-medium">
              Lower Bar: You Will Give (Debit)
            </span>
          </div>
        </div>

        <span>
          {timeRange === 'month'
            ? 'X-Axis: Weeks of current month'
            : 'X-Axis: Monthly progression'}
        </span>
      </div>
    </div>
  );
};

export default PositiveAndNegativeBarChart;
