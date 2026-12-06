import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Sun,
  Moon,
  LogOut,
  RotateCcw,
  Check,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useData } from '../context/DataContext';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { VerifyEmailModal } from '../components/VerifyEmailModal';

export const Settings = () => {
  const { user, updateProfile, logout } = useAuth();
  const { setTheme, isDark } = useTheme();
  const { resetDemoData } = useData();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isSaved, setIsSaved] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    await updateProfile({
      name: name.trim(),
      phone: phone.trim(),
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
          Settings & Preferences
        </h1>
        <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
          Manage your merchant profile and application visual theme.
        </p>
      </div>

      {/* Theme Switcher Card */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0] dark:border-[#334155]">
          <div className="w-8 h-8 rounded-lg bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center font-bold">
            {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              App Theme
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Select your preferred appearance (Saved in LocalStorage)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Light Theme Button */}
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`p-3.5 rounded-lg border text-left flex items-center gap-3 transition-colors ${
              !isDark
                ? 'bg-[#E0F2FE] border-[#0EA5E9] text-[#0F172A]'
                : 'bg-[#F8FAFC] dark:bg-[#334155] border-[#E2E8F0] dark:border-[#334155] text-[#94A3B8] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-white text-[#0EA5E9] flex items-center justify-center shadow-xs">
              <Sun className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">Light Mode</span>
                {!isDark && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#0EA5E9] text-white">
                    Active
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                Ocean Teal Blue theme (Default)
              </p>
            </div>
          </button>

          {/* Dark Theme Button */}
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`p-3.5 rounded-lg border text-left flex items-center gap-3 transition-colors ${
              isDark
                ? 'bg-[#075985] border-[#38BDF8] text-[#F8FAFC]'
                : 'bg-[#F8FAFC] dark:bg-[#334155] border-[#E2E8F0] dark:border-[#334155] text-[#475569] dark:text-[#94A3B8] hover:border-[#CBD5E1]'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-[#38BDF8] flex items-center justify-center shadow-xs">
              <Moon className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">Dark Mode</span>
                {isDark && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#38BDF8] text-[#0F172A]">
                    Active
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#94A3B8]">
                Deep Slate Charcoal theme
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Profile Details Card */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#E2E8F0] dark:border-[#334155]">
          <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] dark:bg-[#334155] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Merchant Profile
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Personal details associated with your Khata account
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                Merchant Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                Registered Email (Read Only)
              </label>
              {user?.isEmailVerified ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsVerifyModalOpen(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-500 hover:text-amber-600 hover:underline"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  Not Verified • Verify Now
                </button>
              )}
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#F1F5F9] dark:bg-[#334155]/60 border border-[#E2E8F0] dark:border-[#334155] text-xs sm:text-sm text-[#94A3B8] cursor-not-allowed"
              />
            </div>
          </div>

          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Check className="w-4 h-4" />
              <span>{isSaved ? 'Saved!' : 'Save Profile'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Account Session Controls */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Session & Data
          </h4>
          <p className="text-xs text-[#94A3B8]">
            Reset demo data or sign out of your account
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsResetModalOpen(true)}
            className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>

          <button
            onClick={() => setIsLogoutModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-red-50 dark:bg-red-950/40 text-[#E11D48] dark:text-[#FB7185] hover:bg-red-100 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Logout Dialog */}
      <ConfirmDialog
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={async () => {
          await logout();
          navigate('/login');
        }}
        title="Sign Out?"
        message="Are you sure you want to log out of your session?"
        confirmText="Sign Out"
        type="danger"
      />

      {/* Reset Dialog */}
      <ConfirmDialog
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={resetDemoData}
        title="Reset Demo Data?"
        message="This will restore all sample customer entries."
        confirmText="Reset"
        type="warning"
      />

      {/* Email Verification Modal */}
      <VerifyEmailModal
        isOpen={isVerifyModalOpen}
        onClose={() => setIsVerifyModalOpen(false)}
        defaultEmail={user?.email || ''}
      />
    </div>
  );
};

export default Settings;
