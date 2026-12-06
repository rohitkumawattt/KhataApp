import api from './api';

export const authService = {
  // Login with email and password
  login: async ({ email, password }) => {
    const response = await api.post('/auth/login', {
      email: email.trim().toLowerCase(),
      password,
    });
    console.log("Login Response : ", response);
    return response.data;
  },

  // Register new user
  register: async ({ name, email, password, phone, profileImage }) => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();
    const trimmedPhone = phone ? phone.trim() : '';

    if (profileImage instanceof File) {
      const formData = new FormData();
      formData.append('name', trimmedName);
      formData.append('email', trimmedEmail);
      formData.append('password', password);
      if (trimmedPhone) formData.append('phone', trimmedPhone);
      formData.append('profileImage', profileImage);
      const response = await api.post('/auth/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    }

    const response = await api.post('/auth/register', {
      name: trimmedName,
      email: trimmedEmail,
      password,
      phone: trimmedPhone,
    });
    return response.data;
  },

  // Send Email Verification OTP
  sendVerificationOtp: async (email) => {
    const response = await api.post('/auth/send-verification-otp', {
      email: email.trim().toLowerCase(),
    });
    return response.data;
  },

  // Resend Email Verification OTP
  resendVerificationOtp: async (email) => {
    const response = await api.post('/auth/resend-verification-otp', {
      email: email.trim().toLowerCase(),
    });
    return response.data;
  },

  // Verify Email with OTP
  verifyEmailOtp: async (email, otp) => {
    const response = await api.post('/auth/verify-email', {
      email: email.trim().toLowerCase(),
      otp: otp.toString().trim(),
    });
    return response.data;
  },

  // Forgot Password - Send OTP to email
  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', {
      email: email.trim().toLowerCase(),
    });
    return response.data;
  },

  // Verify Password Reset OTP
  verifyResetOtp: async (email, otp) => {
    const response = await api.post('/auth/verify-reset-otp', {
      email: email.trim().toLowerCase(),
      otp: otp.toString().trim(),
    });
    return response.data;
  },

  // Reset Password with OTP & new password
  resetPassword: async (email, otp, newPassword) => {
    const response = await api.post('/auth/reset-password', {
      email: email.trim().toLowerCase(),
      otp: otp.toString().trim(),
      newPassword,
    });
    return response.data;
  },

  // Get current logged-in user details
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Update profile details and avatar
  updateProfile: async ({ name, phone, profileImage }) => {
    if (profileImage instanceof File) {
      const formData = new FormData();
      if (name) formData.append('name', name.trim());
      if (phone) formData.append('phone', phone.trim());
      formData.append('profileImage', profileImage);
      const response = await api.put('/auth/update-profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    }

    const response = await api.put('/auth/update-profile', {
      name: name?.trim(),
      phone: phone?.trim(),
    });
    return response.data;
  },

  // Refresh access token
  refreshAccessToken: async (refreshToken) => {
    const response = await api.post('/auth/refresh-token', {
      refreshToken,
    });
    return response.data;
  },

  // Logout from server
  logout: async () => {
    try {
      const response = await api.post('/auth/logout');
      return response.data;
    } catch {
      return { success: true };
    }
  },
};

export default authService;
