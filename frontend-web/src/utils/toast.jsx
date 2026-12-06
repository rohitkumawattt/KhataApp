import toast from 'react-hot-toast';

/**
 * Clean & Professional Toast Notifications for KhataApp
 */
export const notify = {
  success: (title, subtitle = '') => {
    return toast.custom(
      (t) => (
        <div
          className={`${
            t.visible ? 'opacity-100' : 'opacity-0'
          } max-w-sm w-full bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-md rounded-xl p-3 flex items-start gap-2.5 transition-opacity duration-200 pointer-events-auto`}
        >
          <div className="w-6 h-6 rounded-md bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
            ✓
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {title}
            </p>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8] leading-tight whitespace-pre-line">
                {subtitle}
              </p>
            )}
          </div>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] p-0.5 text-xs"
          >
            ✕
          </button>
        </div>
      ),
      { duration: 3500 }
    );
  },

  error: (title, subtitle = '') => {
    return toast.custom(
      (t) => (
        <div
          className={`${
            t.visible ? 'opacity-100' : 'opacity-0'
          } max-w-sm w-full bg-white dark:bg-[#1E293B] border border-red-200 dark:border-red-900 shadow-md rounded-xl p-3 flex items-start gap-2.5 transition-opacity duration-200 pointer-events-auto`}
        >
          <div className="w-6 h-6 rounded-md bg-[#FFE4E6] dark:bg-[#881337] text-[#E11D48] dark:text-[#FB7185] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
            ✕
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {title}
            </p>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8] leading-tight whitespace-pre-line">
                {subtitle}
              </p>
            )}
          </div>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] p-0.5 text-xs"
          >
            ✕
          </button>
        </div>
      ),
      { duration: 4000 }
    );
  },

  info: (title, subtitle = '') => {
    return toast.custom(
      (t) => (
        <div
          className={`${
            t.visible ? 'opacity-100' : 'opacity-0'
          } max-w-sm w-full bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-md rounded-xl p-3 flex items-start gap-2.5 transition-opacity duration-200 pointer-events-auto`}
        >
          <div className="w-6 h-6 rounded-md bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
            ℹ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {title}
            </p>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8] leading-tight whitespace-pre-line">
                {subtitle}
              </p>
            )}
          </div>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] p-0.5 text-xs"
          >
            ✕
          </button>
        </div>
      ),
      { duration: 3500 }
    );
  },
};

export default notify;
