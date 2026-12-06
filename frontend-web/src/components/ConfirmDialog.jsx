import { AlertTriangle, AlertCircle, HelpCircle, X } from 'lucide-react';

export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger', // 'danger' | 'warning' | 'info'
  isLoading = false,
}) => {
  if (!isOpen) return null;

  const iconMap = {
    danger: <AlertTriangle className="w-5 h-5 text-[#E11D48] dark:text-[#FB7185]" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500" />,
    info: <HelpCircle className="w-5 h-5 text-[#0EA5E9] dark:text-[#38BDF8]" />,
  };

  const buttonClassMap = {
    danger: 'bg-[#E11D48] hover:bg-[#BE123C] text-white',
    warning: 'bg-amber-500 hover:bg-amber-600 text-white',
    info: 'bg-[#0EA5E9] hover:bg-[#0284C7] text-white',
  };

  const badgeBgMap = {
    danger: 'bg-[#FFE4E6] dark:bg-[#881337]',
    warning: 'bg-amber-50 dark:bg-amber-950/40',
    info: 'bg-[#E0F2FE] dark:bg-[#075985]',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
      />

      {/* Dialog Content */}
      <div className="relative w-full max-w-sm bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl p-5 shadow-xl z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3.5">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${badgeBgMap[type]}`}>
            {iconMap[type]}
          </div>

          <div className="flex-1 pr-2">
            <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {title}
            </h3>
            <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed whitespace-pre-line">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2 pt-3 border-t border-[#E2E8F0] dark:border-[#334155]">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            disabled={isLoading}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-colors ${buttonClassMap[type]}`}
          >
            {isLoading ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
