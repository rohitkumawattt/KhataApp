import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Smartphone,
  Camera,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ForgotPasswordModal } from '../components/ForgotPasswordModal';
import { VerifyEmailModal } from '../components/VerifyEmailModal';

export const AuthPage = ({ initialMode }) => {
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Screen size detection for responsive sliding layout
  const [isDesktop, setIsDesktop] = useState(() => {
    return typeof window !== 'undefined' ? window.innerWidth >= 768 : true;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine mode from current URL pathname or prop
  const isRegister =
    location.pathname.includes('register') ||
    (initialMode === 'register' && !location.pathname.includes('login'));

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/app/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Form Fields State (matching mobile app fields)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    profileImage: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  // Field Errors State (matching mobile app validation error keys)
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  // Modals state
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [verifyEmailTarget, setVerifyEmailTarget] = useState('');

  // Mode Switcher (Triggers smooth spring slide animation & updates URL)
  const switchMode = (targetIsRegister) => {
    setErrors({ name: '', email: '', password: '' });
    setServerError('');
    navigate(targetIsRegister ? '/register' : '/login');
  };

  // Field change handlers with live error clearing (matching mobile app behavior)
  const handleNameChange = (e) => {
    const text = e.target.value;
    setFormData((prev) => ({ ...prev, name: text }));
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: '' }));
    }
  };

  const handleEmailChange = (e) => {
    const text = e.target.value;
    setFormData((prev) => ({ ...prev, email: text }));
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: '' }));
    }
  };

  const handlePasswordChange = (e) => {
    const text = e.target.value;
    setFormData((prev) => ({ ...prev, password: text }));
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: '' }));
    }
  };

  // Profile image upload handler (matching mobile app profile image selection)
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, profileImage: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    setFormData((prev) => ({ ...prev, profileImage: null }));
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Login submission handler (matching mobile Login.jsx)
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    let hasError = false;
    const newErrors = { email: '', password: '' };

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
      hasError = true;
    } else {
      const emailRegex = /\S+@\S+\.\S+/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
        hasError = true;
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
      hasError = true;
    }

    setErrors(newErrors);
    if (hasError) return;

    setLoading(true);
    try {
      await login({
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate('/app/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Register submission handler (matching mobile Register.jsx)
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    let hasError = false;
    const newErrors = { name: '', email: '', password: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required.';
      hasError = true;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
      hasError = true;
    } else {
      const emailRegex = /\S+@\S+\.\S+/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
        hasError = true;
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
      hasError = true;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
      hasError = true;
    }

    setErrors(newErrors);
    if (hasError) return;

    setLoading(true);
    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        profileImage: formData.profileImage,
      });

      // Verification code sent; open Verify Email modal
      setVerifyEmailTarget(formData.email.trim());
      setIsVerifyOpen(true);
    } catch (err) {
      setServerError(err.message || 'Failed to register account');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifiedSuccess = () => {
    navigate('/app/dashboard', { replace: true });
  };

  return (
    <div className="relative w-screen h-screen max-h-screen overflow-hidden bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col md:flex-row transition-colors">
      {/* ============================================================== */}
      {/* POSTER PANEL (Desktop/Tablet: Slides Left <-> Right)           */}
      {/* Takes 50% width and 100% height, theme-matched, no scrollbar   */}
      {/* ============================================================== */}
      <motion.div
        initial={false}
        className="hidden md:flex md:w-1/2 md:absolute md:top-0 md:bottom-0 md:left-0 md:h-full z-20 bg-[#0EA5E9] dark:bg-[#0F172A] border-r border-[#E2E8F0] dark:border-[#334155] flex-col justify-center items-center p-6 lg:p-12 select-none overflow-hidden transition-colors"
        animate={{
          x: isDesktop ? (isRegister ? '100%' : '0%') : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 180,
          damping: 24,
          mass: 0.8,
        }}
      >
        <div className="max-w-md w-full space-y-5 my-auto">
          {/* Header branding */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Khata Logo"
                className="w-9 h-9 rounded-lg object-contain bg-white dark:bg-slate-800 p-1 border border-[#E2E8F0] dark:border-slate-700 shadow-2xs"
              />
              <div>
                <span className="font-bold text-xl tracking-tight text-white dark:text-[#ffffff]">
                  Khata
                </span>
                <p className="text-[10px] text-white dark:text-[#94A3B8] uppercase tracking-wider font-semibold">
                  Digital Ledger
                </p>
              </div>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] border border-[#BAE6FD] dark:border-[#0369A1]">
              v1.0 Ready
            </span>
          </div>

          {/* Clean Concise Tagline */}
          <div>
            <h2 className="text-xl lg:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-snug">
              Smart Digital Khata for Merchants
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-1 leading-relaxed">
              Track who owes you and who you owe.
            </p>
          </div>

          {/* ============================================================== */}
          {/* COMPACT CLEAN LIVE LEDGER PREVIEW CARD                         */}
          {/* ============================================================== */}
          <div className="bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-xl p-4 shadow-sm space-y-3 transition-colors">
            {/* Top row with status pulse */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#334155] pb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#059669] dark:bg-[#34D399] animate-pulse" />
                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Ledger Standing
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase text-[#475569] dark:text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#334155] px-2 py-0.5 rounded">
                Auto-Synced
              </span>
            </div>

            {/* Metrics Chips (Lene Hai / Dene Hai) */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-[#D1FAE5] dark:bg-[#064E3B]/50 border border-[#A7F3D0] dark:border-[#064E3B] rounded-lg p-2.5 transition-colors">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>You Will Get</span>
                </div>
                <div className="text-base lg:text-lg font-bold font-mono text-[#059669] dark:text-[#34D399] mt-0.5 tabular-nums">
                  ₹24,500
                </div>
              </div>

              <div className="bg-[#FFE4E6] dark:bg-[#881337]/50 border border-[#FECDD3] dark:border-[#881337] rounded-lg p-2.5 transition-colors">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E11D48] dark:text-[#FB7185]">
                  <TrendingDown className="w-3.5 h-3.5" />
                  <span>You Will Give</span>
                </div>
                <div className="text-base lg:text-lg font-bold font-mono text-[#E11D48] dark:text-[#FB7185] mt-0.5 tabular-nums">
                  ₹8,200
                </div>
              </div>
            </div>

            {/* Clean Recent Transaction Rows (Compact 2 rows) */}
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#F8FAFC] dark:bg-[#334155]/50 border border-[#E2E8F0] dark:border-[#334155]">
                <div>
                  <p className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">Rahul Sharma</p>
                  <p className="text-[10px] text-[#475569] dark:text-[#94A3B8]">Wholesale Supplies • Today</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#059669] dark:text-[#34D399] font-mono tabular-nums">
                    +₹12,000
                  </span>
                  <p className="text-[9px] text-[#059669] dark:text-[#34D399] font-medium">You will get</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#F8FAFC] dark:bg-[#334155]/50 border border-[#E2E8F0] dark:border-[#334155]">
                <div>
                  <p className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">Priya Verma</p>
                  <p className="text-[10px] text-[#475569] dark:text-[#94A3B8]">Packaging Material • Yesterday</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#E11D48] dark:text-[#FB7185] font-mono tabular-nums">
                    -₹4,500
                  </span>
                  <p className="text-[9px] text-[#E11D48] dark:text-[#FB7185] font-medium">You will give</p>
                </div>
              </div>
            </div>

            {/* Net Balance footer */}
            <div className="pt-1.5 flex items-center justify-between text-xs text-[#475569] dark:text-[#94A3B8] border-t border-[#E2E8F0] dark:border-[#334155]">
              <span>Net Balance:</span>
              <span className="font-bold font-mono text-[#059669] dark:text-[#34D399] tabular-nums">
                +₹16,300 (In Profit)
              </span>
            </div>
          </div>

          {/* Concise Footer Badges */}
          <div className="flex items-center justify-between text-[11px] text-[#475569] dark:text-[#94A3B8] pt-1">
            <span className="flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-[#0EA5E9] dark:text-[#38BDF8]" />
              Web & Android Sync
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399]" />
              100% Encrypted Cloud
            </span>
          </div>
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* FORM PANEL (Desktop/Tablet: Slides Right <-> Left)             */}
      {/* Clean vertical layout, fits screen with no scroll              */}
      {/* ============================================================== */}
      <motion.div
        initial={false}
        className="w-full md:w-1/2 md:absolute md:top-0 md:bottom-0 md:left-1/2 md:h-full z-10 flex flex-col justify-center items-center p-6 sm:p-10 lg:p-14 overflow-y-auto bg-white dark:bg-[#1E293B] transition-colors"
        animate={{
          x: isDesktop ? (isRegister ? '-100%' : '0%') : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 180,
          damping: 24,
          mass: 0.8,
        }}
      >
        <div className="w-full max-w-sm mx-auto my-auto">
          {/* Mobile Top Brand Header */}
          <div className="md:hidden flex items-center gap-2 mb-5">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-7 h-7 rounded-lg object-contain bg-[#F1F5F9] dark:bg-slate-800 p-1"
            />
            <div>
              <span className="font-bold text-base text-[#0EA5E9] dark:text-[#38BDF8]">
                Khata
              </span>
              <p className="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                Smart Digital Khata
              </p>
            </div>
          </div>

          {/* ========================================================== */}
          {/* REGISTER VIEW (Matches frontend/src/screens/Register.jsx)  */}
          {/* ========================================================== */}
          {isRegister ? (
            <div>
              {/* Header Title & Subtitle */}
              <div className="mb-4 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
                  Create Account
                </h1>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
                  Sign up to start managing your Khata
                </p>
              </div>

              {/* Profile Image Picker (Circular Avatar matching mobile) */}
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-16 h-16 rounded-full border-2 border-[#0EA5E9] dark:border-[#38BDF8] bg-[#E0F2FE] dark:bg-[#075985] flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-90 transition-opacity shadow-2xs"
                    title="Upload Profile Picture"
                  >
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Profile Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-[#0EA5E9] dark:text-[#38BDF8]" />
                    )}
                  </div>

                  {imagePreview ? (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center border-2 border-white dark:border-[#1E293B] shadow-2xs"
                      title="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#0EA5E9] dark:bg-[#38BDF8] text-white dark:text-[#0F172A] flex items-center justify-center border-2 border-white dark:border-[#1E293B] shadow-2xs"
                      title="Upload photo"
                    >
                      <Camera className="w-3 h-3" />
                    </button>
                  )}

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
              </div>

              {serverError && (
                <div className="mb-3 p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-[#E11D48] dark:text-red-400 text-xs font-medium">
                  {serverError}
                </div>
              )}

              {/* Register Form */}
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                {/* Full Name */}
                <div>
                  <div
                    className={`relative flex items-center rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border transition-colors ${errors.name
                      ? 'border-[#E11D48]'
                      : 'border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#0EA5E9] dark:focus-within:border-[#38BDF8]'
                      }`}
                  >
                    <User className="w-4 h-4 ml-3.5 text-[#94A3B8] shrink-0" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleNameChange}
                      className="w-full px-3 py-2 bg-transparent text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-[11px] text-[#E11D48] mt-0.5 font-medium pl-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <div
                    className={`relative flex items-center rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border transition-colors ${errors.email
                      ? 'border-[#E11D48]'
                      : 'border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#0EA5E9] dark:focus-within:border-[#38BDF8]'
                      }`}
                  >
                    <Mail className="w-4 h-4 ml-3.5 text-[#94A3B8] shrink-0" />
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleEmailChange}
                      className="w-full px-3 py-2 bg-transparent text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[11px] text-[#E11D48] mt-0.5 font-medium pl-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password with Eye Toggle */}
                <div>
                  <div
                    className={`relative flex items-center rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border transition-colors ${errors.password
                      ? 'border-[#E11D48]'
                      : 'border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#0EA5E9] dark:focus-within:border-[#38BDF8]'
                      }`}
                  >
                    <Lock className="w-4 h-4 ml-3.5 text-[#94A3B8] shrink-0" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2 bg-transparent text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="mr-3 text-[#94A3B8] hover:text-[#475569] dark:hover:text-[#F8FAFC] focus:outline-none"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-[11px] text-[#E11D48] mt-0.5 font-medium pl-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Submit Button (Sign Up) */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 mt-1 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-2xs"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-white dark:border-[#0F172A] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Sign Up</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Bottom Switch to Login CTA */}
              <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#334155] text-center text-xs text-[#475569] dark:text-[#94A3B8]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode(false)}
                  className="font-bold text-[#0EA5E9] dark:text-[#38BDF8] hover:underline ml-1"
                >
                  Log In
                </button>
              </div>
            </div>
          ) : (
            /* ========================================================== */
            /* LOGIN VIEW (Matches frontend/src/screens/Login.jsx)        */
            /* ========================================================== */
            <div>
              {/* Header Title & Subtitle */}
              <div className="mb-5 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
                  Welcome Back!
                </h1>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
                  Log in to access your Khata account
                </p>
              </div>

              {serverError && (
                <div className="mb-3.5 p-2.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-[#E11D48] dark:text-red-400 text-xs font-medium">
                  {serverError}
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                {/* Email Address */}
                <div>
                  <div
                    className={`relative flex items-center rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border transition-colors ${errors.email
                      ? 'border-[#E11D48]'
                      : 'border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#0EA5E9] dark:focus-within:border-[#38BDF8]'
                      }`}
                  >
                    <Mail className="w-4 h-4 ml-3.5 text-[#94A3B8] shrink-0" />
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleEmailChange}
                      className="w-full px-3 py-2.5 bg-transparent text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[11px] text-[#E11D48] mt-1 font-medium pl-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password with Eye Toggle */}
                <div>
                  <div
                    className={`relative flex items-center rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border transition-colors ${errors.password
                      ? 'border-[#E11D48]'
                      : 'border-[#E2E8F0] dark:border-[#334155] focus-within:border-[#0EA5E9] dark:focus-within:border-[#38BDF8]'
                      }`}
                  >
                    <Lock className="w-4 h-4 ml-3.5 text-[#94A3B8] shrink-0" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handlePasswordChange}
                      className="w-full px-3 py-2.5 bg-transparent text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="mr-3 text-[#94A3B8] hover:text-[#475569] dark:hover:text-[#F8FAFC] focus:outline-none"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-[11px] text-[#E11D48] mt-1 font-medium pl-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Actions row: Forgot Password & Verify Email */}
                <div className="flex items-center justify-between text-xs pt-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setVerifyEmailTarget(formData.email.trim());
                      setIsVerifyOpen(true);
                    }}
                    className="font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0EA5E9] dark:hover:text-[#38BDF8] transition-colors"
                  >
                    Verify Email OTP
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsForgotOpen(true)}
                    className="font-semibold text-[#0EA5E9] dark:text-[#38BDF8] hover:underline transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Submit Button (Log In) */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 mt-1 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-2xs"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-white dark:border-[#0F172A] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Log In</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Bottom Switch to Register CTA */}
              <div className="mt-6 pt-5 border-t border-[#E2E8F0] dark:border-[#334155] text-center text-xs text-[#475569] dark:text-[#94A3B8]">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode(true)}
                  className="font-bold text-[#0EA5E9] dark:text-[#38BDF8] hover:underline ml-1"
                >
                  Sign Up
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* FORGOT PASSWORD MODAL (4-digit OTP matching backend & mobile)  */}
      {/* ============================================================== */}
      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
        defaultEmail={formData.email}
        onSuccess={(updatedEmail) => {
          setFormData((prev) => ({ ...prev, email: updatedEmail }));
          setServerError('');
        }}
      />

      {/* ============================================================== */}
      {/* EMAIL VERIFICATION MODAL (4-digit OTP matching backend)        */}
      {/* ============================================================== */}
      <VerifyEmailModal
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        defaultEmail={verifyEmailTarget || formData.email}
        onVerified={handleVerifiedSuccess}
      />
    </div>
  );
};

export default AuthPage;
