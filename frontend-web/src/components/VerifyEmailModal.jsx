import { useState, useEffect } from 'react';
import { Mail, CheckCircle2, RefreshCw, X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const VerifyEmailModal = ({
  isOpen,
  onClose,
  defaultEmail = '',
  onVerified,
}) => {
  const { verifyEmail, resendVerificationOtp } = useAuth();

  const [emailInput, setEmailInput] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [countdown, setCountdown] = useState(30);

  // Active email is either user input or defaultEmail
  const activeEmail = emailInput || defaultEmail;
  const canResend = countdown <= 0;

  // Countdown timer for resend
  useEffect(() => {
    if (!isOpen || countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, isOpen]);

  if (!isOpen) return null;

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`verify-otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`verify-otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').trim();
    if (/^\d{4}$/.test(pasteData)) {
      const digits = pasteData.split('');
      setOtp(digits);
      const lastInput = document.getElementById('verify-otp-3');
      if (lastInput) lastInput.focus();
    }
  };

  const handleResend = async () => {
    if (!canResend || !activeEmail.trim()) return;

    setIsResending(true);
    setErrorMessage('');

    try {
      await resendVerificationOtp(activeEmail.trim());
      setCountdown(30);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to resend verification code');
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join('');

    if (!activeEmail.trim()) {
      setErrorMessage('Email address is required');
      return;
    }

    if (fullOtp.length !== 4) {
      setErrorMessage('Please enter the full 4-digit verification code.');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      const result = await verifyEmail({ email: activeEmail.trim(), otp: fullOtp });
      if (result?.success) {
        if (onVerified) onVerified(result);
        onClose();
      }
    } catch (err) {
      setErrorMessage(err.message || 'Verification failed. Please check the code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-6 shadow-xl z-10 transition-colors">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Verify Your Email
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Enter the 4-digit code sent to your inbox
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-medium">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
              Account Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-[#94A3B8]" />
              <input
                type="email"
                required
                value={activeEmail}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
              />
            </div>
          </div>

          {/* 4-Digit OTP Inputs */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
              4-Digit Verification Code
            </label>
            <div className="flex justify-center gap-3" onPaste={handlePaste}>
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`verify-otp-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-14 h-14 text-center text-xl font-bold rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
                />
              ))}
            </div>
          </div>

          {/* Resend Action */}
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-[#475569] dark:text-[#94A3B8]">
              Didn't receive the code?
            </span>
            <button
              type="button"
              disabled={!canResend || isResending}
              onClick={handleResend}
              className="inline-flex items-center gap-1 font-semibold text-[#0EA5E9] dark:text-[#38BDF8] hover:underline disabled:opacity-50 disabled:no-underline"
            >
              {isResending ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : canResend ? (
                'Resend Code'
              ) : (
                `Resend in ${countdown}s`
              )}
            </button>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-lg bg-[#F1F5F9] dark:bg-[#334155] hover:bg-[#E2E8F0] dark:hover:bg-[#475569] text-[#0F172A] dark:text-[#F8FAFC] text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || otp.join('').length !== 4}
              className="flex-1 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <span className="inline-block w-4 h-4 border-2 border-white dark:border-[#0F172A] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify Email</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerifyEmailModal;
