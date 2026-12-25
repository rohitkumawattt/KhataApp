import { X, Check, FileText } from 'lucide-react';

const NOTE_LINES = [
  'aman 12000 diye (shop ka saman)',
  'priya ko 1800 dena h shayad',
  'karan 12500 17 dec??',
  'sachin 500 wapas aaye',
  'priya 400 diye 15 dec ya 16',
];

const KHATA_ENTRIES = [
  { name: 'Aman Sharma', note: '17 Dec, shop supplies', amount: '+₹12,000', type: 'get' },
  { name: 'Priya Verma', note: '15 Dec, shared bill', amount: '-₹1,800', type: 'give' },
  { name: 'Karan Mehta', note: '12 Dec, travel advance', amount: '+₹12,500', type: 'get' },
];

const COMPARISON_ROWS = [
  { feature: 'Adding entries', notes: 'Type everything each time', khata: 'Structured 2-tap entry' },
  { feature: 'Edit or delete', notes: 'Edit one long paragraph', khata: 'Change one entry only' },
  { feature: 'Find a person', notes: 'Endless scrolling', khata: 'Ledger for every person' },
  { feature: 'Totals', notes: 'Add up by hand', khata: 'Auto net balance' },
  { feature: 'Passwords', notes: 'Stored in plain text', khata: 'AES-256 vault' },
];

const ROW_GRID =
  'sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)]';

export const ProblemSection = () => {
  return (
    <section
      id="whykhata"
      className="py-8 sm:py-12 bg-white dark:bg-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Why plain Notes apps fall short
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
            Tracking money in a basic Notes app feels quick at first, but as entries grow,
            reading, editing, and reconciling balances quickly becomes messy.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Before / after */}
          <div className="grid md:grid-cols-2 gap-5 ">
            {/* Notes app */}
            <div className="p-5 sm:p-6 rounded-lg border border-[#E2E8F0] dark:border-[#334155] shadow-lg">
              <div className="flex items-center gap-2 text-[#475569] dark:text-[#94A3B8] border-b-2 py-2">
                <FileText className="w-5 h-5" aria-hidden="true" />
                <span className="text-sm font-semibold">Notes app</span>
              </div>
              <ul className="mt-4 space-y-2 font-mono text-[13px] leading-6 text-[#475569] dark:text-[#94A3B8]">
                {NOTE_LINES.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#475569] dark:text-[#94A3B8]">
                Total? Count it yourself.
              </p>
            </div>

            {/* Khata */}
            <div className="relative p-5 sm:p-6 rounded-lg border-2 border-[#0EA5E9] dark:border-[#38BDF8] shadow-lg shadow-[#0EA5E9]/10">
              <span className="absolute -top-3 right-5 px-3 py-1 rounded-full bg-[#0EA5E9] dark:bg-[#38BDF8] text-[11px] font-bold uppercase tracking-wide text-white dark:text-[#0F172A]">
                Recommended
              </span>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[#0F172A] dark:text-[#F8FAFC]">
                  <img src="/logo.png" alt="logo image" className='w-7 h-7 rounded-lg' />
                  <span className="text-sm font-semibold">Khata</span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#E0F2FE] dark:bg-[#075985] text-xs font-semibold text-[#0284C7] dark:text-[#F8FAFC]">
                  Net +₹22,700
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {KHATA_ENTRIES.map((entry) => (
                  <li
                    key={entry.name}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md border border-[#E2E8F0] dark:border-[#334155]"
                  >
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full bg-[#E0F2FE] dark:bg-[#334155] text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]"
                    >
                      {entry.name[0]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {entry.name}
                      </p>
                      <p className="truncate text-xs text-[#475569] dark:text-[#94A3B8]">
                        {entry.note}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-sm font-bold tabular-nums ${entry.type === 'get'
                        ? 'text-[#059669] dark:text-[#34D399]'
                        : 'text-[#E11D48] dark:text-[#FB7185]'
                        }`}
                    >
                      {entry.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Comparison table */}
          <div className="mt-8 rounded-lg overflow-hidden border border-[#E2E8F0] dark:border-[#334155]">
            <div className={`hidden sm:grid ${ROW_GRID} text-xs font-semibold`}>
              <div className="px-5 py-3 text-[#475569] dark:text-[#94A3B8]">Feature</div>
              <div className="px-5 py-3 text-[#475569] dark:text-[#94A3B8]">Notes app</div>
              <div className="px-5 py-3 bg-[#E0F2FE] dark:bg-[#075985] text-[#0284C7] dark:text-[#F8FAFC]">
                Khata
              </div>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.feature}
                className={`grid ${ROW_GRID} text-sm border-t first:border-t-0 sm:border-t border-[#E2E8F0] dark:border-[#334155]`}
              >
                <div className="px-5 pt-4 sm:py-3.5 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {row.feature}
                </div>
                <div className="px-5 pt-1.5 sm:py-3.5 flex items-center gap-2 text-[#475569] dark:text-[#94A3B8]">
                  <X className="w-4 h-4 shrink-0 text-[#94A3B8] dark:text-[#64748B]" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Notes app: </span>
                    {row.notes}
                  </span>
                </div>
                <div className="mt-2 sm:mt-0 px-5 py-3 sm:py-3.5 flex items-center gap-2 bg-[#E0F2FE]/60 dark:bg-[#075985]/30 text-[#0F172A] dark:text-[#F8FAFC]">
                  <Check className="w-4 h-4 shrink-0 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Khata: </span>
                    {row.khata}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;