import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Back, Mail } from '../assets';
import { showErrorToast, showSuccessToast } from '../utils/toast';

const VerifyEmail = ({ navigation, route }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { verifyEmailOtp, sendVerificationOtp, resendVerificationOtp } = useAuth();

  const initialEmail = route.params?.email?.trim().toLowerCase() || '';
  const otpAlreadySent = Boolean(route.params?.otpAlreadySent);

  const [emailInput, setEmailInput] = useState(initialEmail);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(otpAlreadySent ? 30 : 0);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const autoSentRef = useRef(false);

  const activeEmail = (initialEmail || emailInput).trim().toLowerCase();
  const canResend = timer <= 0 && !resending;

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) return;

    const timeout = setTimeout(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [timer]);

  // If navigated with an email and OTP wasn't sent yet, automatically trigger sendVerificationOtp
  const sendInitialOtpIfNeeded = useCallback(async () => {
    if (autoSentRef.current || otpAlreadySent || !initialEmail) return;
    autoSentRef.current = true;

    setResending(true);
    setErrorMsg('');
    const result = await sendVerificationOtp(initialEmail);
    setResending(false);

    if (result.success) {
      setTimer(30);
      showSuccessToast(
        'OTP Sent',
        result.message || `A 4-digit verification code has been sent to ${initialEmail}`
      );
    } else {
      setErrorMsg(result.message || 'Failed to send verification OTP.');
      showErrorToast('Send Failed', result.message || 'Failed to send verification OTP.');
    }
  }, [initialEmail, otpAlreadySent, sendVerificationOtp]);

  useEffect(() => {
    sendInitialOtpIfNeeded();
  }, [sendInitialOtpIfNeeded]);

  const handleOtpChange = (text, index) => {
    const clean = text.replace(/[^0-9]/g, '');
    setErrorMsg('');

    // Handle pasted 4-digit code
    if (clean.length > 1) {
      const digits = clean.slice(0, 4).split('');
      const nextOtp = ['', '', '', ''];
      digits.forEach((d, idx) => {
        nextOtp[idx] = d;
      });
      setOtp(nextOtp);
      const focusIdx = Math.min(digits.length - 1, 3);
      inputRefs[focusIdx].current?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = clean;
    setOtp(newOtp);

    if (clean.length > 0 && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleResendCode = async () => {
    if (!canResend) return;

    if (!activeEmail || !/\S+@\S+\.\S+/.test(activeEmail)) {
      const msg = 'Please enter a valid email address first.';
      setErrorMsg(msg);
      showErrorToast('Invalid Email', msg);
      return;
    }

    setResending(true);
    setErrorMsg('');

    const result = await resendVerificationOtp(activeEmail);
    setResending(false);

    if (result.success) {
      setTimer(30);
      showSuccessToast(
        'Verification Code Sent',
        result.message || `A 4-digit code has been sent to ${activeEmail}`
      );
    } else {
      setErrorMsg(result.message || 'Failed to send verification code.');
      showErrorToast('Error', result.message || 'Failed to send verification code.');
    }
  };

  const handleVerify = async () => {
    if (!activeEmail || !/\S+@\S+\.\S+/.test(activeEmail)) {
      const msg = 'Please enter a valid email address.';
      setErrorMsg(msg);
      showErrorToast('Invalid Email', msg);
      return;
    }

    const code = otp.join('');
    if (code.length < 4) {
      const msg = 'Please enter the full 4-digit verification code.';
      setErrorMsg(msg);
      showErrorToast('Incomplete Code', msg);
      return;
    }

    setErrorMsg('');
    setLoading(true);
    const result = await verifyEmailOtp(activeEmail, code);
    setLoading(false);

    if (result.success) {
      showSuccessToast('Email Verified', 'Your email has been verified successfully!');
    } else {
      const msg = result.message || 'Invalid or expired OTP';
      setErrorMsg(msg);
      showErrorToast('Verification Failed', msg);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Back Button */}
      <TouchableOpacity
        style={[
          styles.backButton,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
        onPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate('login');
          }
        }}
      >
        <Back width={16} height={16} fill={theme.textPrimary} />
      </TouchableOpacity>

      {/* Hero Icon */}
      <View style={styles.heroSection}>
        <View
          style={[
            styles.iconBadge,
            { backgroundColor: theme.primaryLight, borderColor: theme.primary },
          ]}
        >
          <Mail width={32} height={32} fill={theme.primary} />
        </View>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Verify Your Email</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          {initialEmail
            ? "We've sent a 4-digit verification code to"
            : 'Enter your registered email and 4-digit OTP'}
        </Text>
        {initialEmail ? (
          <Text style={[styles.emailBadge, { color: theme.primary }]}>{initialEmail}</Text>
        ) : (
          <View
            style={[
              styles.emailInputWrapper,
              { backgroundColor: theme.surfaceSubtle, borderColor: theme.border },
            ]}
          >
            <TextInput
              style={[styles.emailInput, { color: theme.textPrimary }]}
              placeholder="Enter your email address"
              placeholderTextColor={theme.textMuted}
              value={emailInput}
              onChangeText={(text) => {
                setEmailInput(text);
                if (errorMsg) setErrorMsg('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        )}
      </View>

      {/* Inline Error Banner */}
      {errorMsg ? (
        <View
          style={[
            styles.errorBanner,
            { backgroundColor: theme.amountGiveBg, borderColor: theme.amountGive },
          ]}
        >
          <Text style={[styles.errorBannerText, { color: theme.amountGive }]}>{errorMsg}</Text>
        </View>
      ) : null}

      {/* OTP Input Fields */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={inputRefs[index]}
            style={[
              styles.otpBox,
              {
                backgroundColor: theme.surfaceSubtle,
                borderColor: digit !== '' ? theme.primary : theme.border,
                color: theme.textPrimary,
              },
            ]}
            value={digit}
            onChangeText={(text) => handleOtpChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={4}
            selectTextOnFocus
          />
        ))}
      </View>

      {/* Resend Code Timer */}
      <View style={styles.resendSection}>
        <Text style={[styles.resendText, { color: theme.textSecondary }]}>
          Didn&apos;t receive the code?{' '}
        </Text>
        {resending ? (
          <ActivityIndicator size="small" color={theme.primary} />
        ) : canResend ? (
          <TouchableOpacity onPress={handleResendCode} activeOpacity={0.7}>
            <Text style={[styles.resendLink, { color: theme.primary }]}>Send / Resend Code</Text>
          </TouchableOpacity>
        ) : (
          <Text style={[styles.timerText, { color: theme.textSecondary }]}>
            Resend in{' '}
            <Text style={[styles.timerHighlight, { color: theme.primary }]}>{timer}s</Text>
          </Text>
        )}
      </View>

      {/* Verify Button */}
      <TouchableOpacity
        style={[
          styles.verifyBtn,
          { backgroundColor: theme.primary, shadowColor: theme.primary },
          (loading || resending) && styles.disabledBtn,
        ]}
        activeOpacity={0.85}
        onPress={handleVerify}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.verifyBtnText}>Verify & Continue</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

export default VerifyEmail;

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 32,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 6,
  },
  emailBadge: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  emailInputWrapper: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    marginTop: 10,
    justifyContent: 'center',
  },
  emailInput: {
    fontSize: 14,
    paddingVertical: 0,
  },
  errorBanner: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 20,
  },
  errorBannerText: {
    fontSize: 12.5,
    fontWeight: '600',
    textAlign: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 28,
  },
  otpBox: {
    width: 58,
    height: 60,
    borderRadius: 14,
    borderWidth: 1.5,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
  },
  resendSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  resendText: {
    fontSize: 14,
  },
  resendLink: {
    fontSize: 14,
    fontWeight: '700',
  },
  timerText: {
    fontSize: 14,
  },
  timerHighlight: {
    fontWeight: '700',
  },
  verifyBtn: {
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    elevation: 3,
  },
  disabledBtn: {
    opacity: 0.75,
  },
  verifyBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
