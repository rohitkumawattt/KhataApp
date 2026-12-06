import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { notify } from '../utils/toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('khata_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('khata_token') || null;
  });

  const [loading, setLoading] = useState(true);

  // Check current session with backend on initial load
  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const data = await authService.getCurrentUser();
        if (isMounted && data?.success && data.user) {
          setUser(data.user);
          localStorage.setItem('khata_user', JSON.stringify(data.user));
          const currentToken = localStorage.getItem('khata_token');
          if (currentToken) {
            setToken(currentToken);
          }
        }
      } catch (err) {
        if (isMounted && err.response && err.response.status === 401) {
          localStorage.removeItem('khata_token');
          localStorage.removeItem('khata_user');
          setToken(null);
          setUser(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    checkSession();

    return () => {
      isMounted = false;
    };
  }, []);

  // Login handler
  const login = async ({ email, password }) => {
    try {
      const data = await authService.login({ email, password });
      console.log("Login Response authservice : ", data);
      if (data && data.success) {
        const authToken = data.accessToken;
        const authUser = data.user;

        setToken(authToken);
        setUser(authUser);
        localStorage.setItem('khata_token', authToken);
        if (data.refreshToken) {
          localStorage.setItem('khata_refresh_token', data.refreshToken);
        }
        localStorage.setItem('khata_user', JSON.stringify(authUser));

        notify.success(
          'Login Successful',
          `Welcome back, ${authUser.name || 'Merchant'}!`
        );

        return { success: true, user: authUser };
      }
      throw new Error(data?.message || 'Login failed');
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Invalid email or password';
      notify.error('Login Failed', msg);
      throw new Error(msg, { cause: error });
    }
  };

  // Register handler
  const register = async ({ name, email, password, phone, profileImage }) => {
    try {
      const data = await authService.register({ name, email, password, phone, profileImage });
      if (data && data.success) {
        notify.success(
          'Registration Successful',
          data.message || 'Verification code sent to your email.'
        );
        return { success: true, message: data.message, user: data.user };
      }
      throw new Error(data?.message || 'Registration failed');
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Registration failed';
      notify.error('Registration Failed', msg);
      throw new Error(msg, { cause: error });
    }
  };

  // Verify Email with OTP
  const verifyEmail = async ({ email, otp }) => {
    try {
      const data = await authService.verifyEmailOtp(email, otp);
      if (data && data.success) {
        if (data.accessToken && data.user) {
          setToken(data.accessToken);
          setUser(data.user);
          localStorage.setItem('khata_token', data.accessToken);
          if (data.refreshToken) {
            localStorage.setItem('khata_refresh_token', data.refreshToken);
          }
          localStorage.setItem('khata_user', JSON.stringify(data.user));
        } else if (user) {
          const updatedUser = { ...user, isEmailVerified: true };
          setUser(updatedUser);
          localStorage.setItem('khata_user', JSON.stringify(updatedUser));
        }

        notify.success('Email Verified', data.message || 'Your email has been verified successfully.');
        return { success: true, ...data };
      }
      throw new Error(data?.message || 'Verification failed');
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Invalid or expired OTP';
      notify.error('Verification Failed', msg);
      throw new Error(msg, { cause: error });
    }
  };

  // Resend Email Verification OTP
  const resendVerificationOtp = async (email) => {
    try {
      const data = await authService.resendVerificationOtp(email);
      if (data && data.success) {
        notify.success('OTP Sent', data.message || 'New verification OTP sent to your email.');
        return { success: true, message: data.message };
      }
      throw new Error(data?.message || 'Failed to send OTP');
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to resend verification OTP';
      notify.error('Resend Failed', msg);
      throw new Error(msg, { cause: error });
    }
  };

  // Request Forgot Password OTP
  const forgotPassword = async (email) => {
    try {
      const data = await authService.forgotPassword(email);
      if (data && data.success) {
        notify.success('Reset Code Sent', data.message || 'Password reset OTP sent to your email.');
        return { success: true, message: data.message };
      }
      throw new Error(data?.message || 'Failed to send reset OTP');
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to send reset OTP';
      notify.error('Request Failed', msg);
      throw new Error(msg, { cause: error });
    }
  };

  // Verify Reset OTP
  const verifyResetOtp = async (email, otp) => {
    try {
      const data = await authService.verifyResetOtp(email, otp);
      if (data && data.success) {
        notify.success('OTP Verified', data.message || 'OTP verified successfully.');
        return { success: true };
      }
      throw new Error(data?.message || 'Invalid or expired OTP');
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Invalid or expired OTP';
      notify.error('Verification Failed', msg);
      throw new Error(msg, { cause: error });
    }
  };

  // Reset Password
  const resetPassword = async (email, otp, newPassword) => {
    try {
      const data = await authService.resetPassword(email, otp, newPassword);
      if (data && data.success) {
        notify.success('Password Reset', data.message || 'Password has been updated. Please log in.');
        return { success: true };
      }
      throw new Error(data?.message || 'Failed to reset password');
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Failed to reset password';
      notify.error('Reset Failed', msg);
      throw new Error(msg, { cause: error });
    }
  };

  // Update Profile
  const updateProfile = async ({ name, phone, profileImage }) => {
    try {
      const data = await authService.updateProfile({ name, phone, profileImage });
      if (data && data.success) {
        const updatedUser = { ...user, ...data.user };
        setUser(updatedUser);
        localStorage.setItem('khata_user', JSON.stringify(updatedUser));
        notify.success('Profile Updated', 'Your profile details have been saved.');
        return updatedUser;
      }
    } catch {
      // Local fallback
      const updated = { ...user, name, phone };
      setUser(updated);
      localStorage.setItem('khata_user', JSON.stringify(updated));
      notify.success('Profile Updated', 'Your details have been updated.');
      return updated;
    }
  };

  // Logout handler
  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // ignore
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem('khata_token');
      localStorage.removeItem('khata_refresh_token');
      localStorage.removeItem('khata_user');
      notify.info('Logged Out', 'You have been signed out.');
    }
  };

  const isAuthenticated = Boolean(token && user);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        login,
        register,
        verifyEmail,
        resendVerificationOtp,
        forgotPassword,
        verifyResetOtp,
        resetPassword,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
