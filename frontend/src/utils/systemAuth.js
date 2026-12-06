import { NativeModules, Platform } from 'react-native';

const getSystemAuthModule = () => NativeModules?.SystemAuth || null;

export const isDeviceLockAvailable = async () => {
    const SystemAuth = getSystemAuthModule();
    if (Platform.OS !== 'android' || typeof SystemAuth?.isDeviceSecure !== 'function') {
        return false;
    }
    try {
        return Boolean(await SystemAuth.isDeviceSecure());
    } catch {
        return false;
    }
};

export const authenticateWithSystemLock = async ({
    title = 'Unlock Password Vault',
    subtitle = 'Verify your phone lock (PIN, Pattern, Password, or Biometric)',
} = {}) => {
    if (Platform.OS !== 'android') {
        return {
            success: false,
            unavailable: true,
            message: 'System lock authentication is supported on Android devices.',
        };
    }

    const SystemAuth = getSystemAuthModule();
    if (!SystemAuth || typeof SystemAuth.authenticate !== 'function') {
        return {
            success: false,
            unavailable: true,
            message:
                'System lock module is not linked in this build yet. Please rebuild the Android app (npm run android).',
        };
    }

    try {
        const result = await SystemAuth.authenticate(title, subtitle);
        return result || { success: false, message: 'System authentication failed.' };
    } catch (error) {
        return {
            success: false,
            message: error?.message || 'Unable to verify device lock.',
        };
    }
};
