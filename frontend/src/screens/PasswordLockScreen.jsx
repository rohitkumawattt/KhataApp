import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Linking,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useVault } from '../context/VaultContext';
import { Back, Lock } from '../assets';
import { authenticateWithSystemLock } from '../utils/systemAuth';
import { showErrorToast, showSuccessToast } from '../utils/toast';

const PasswordLockScreen = ({ navigation, route }) => {
    const { theme } = useTheme();
    const styles = getStyles(theme);
    const { unlockVault } = useVault();

    const {
        targetRoute = 'MainTabs',
        targetParams = { screen: 'Password' },
    } = route?.params || {};

    const [authenticating, setAuthenticating] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [noDeviceLock, setNoDeviceLock] = useState(false);
    const hasPromptedRef = useRef(false);

    const navigateToDestination = useCallback(() => {
        if (targetRoute === 'AddPassword') {
            navigation.replace('AddPassword', targetParams);
            return;
        }
        navigation.navigate(targetRoute, targetParams);
    }, [navigation, targetRoute, targetParams]);

    const handleSystemUnlock = useCallback(async () => {
        if (authenticating) return;

        setAuthenticating(true);
        setStatusMessage('');
        setNoDeviceLock(false);

        const result = await authenticateWithSystemLock({
            title: 'Unlock Khata Password Vault',
            subtitle: 'Use your phone PIN, pattern, password, or fingerprint',
        });

        setAuthenticating(false);

        if (result.success) {
            unlockVault();
            showSuccessToast('Vault Unlocked', 'Verified with your system lock.');
            navigateToDestination();
            return;
        }

        if (result.noDeviceLock) {
            setNoDeviceLock(true);
            setStatusMessage(
                result.message ||
                'No screen lock is enabled on your phone. Please set a PIN, pattern, or password in Settings.'
            );
            return;
        }

        const msg =
            result.message ||
            (result.cancelled
                ? 'Verification cancelled. Tap below to try again.'
                : 'System verification failed. Please try again.');

        setStatusMessage(msg);
        if (!result.cancelled) {
            showErrorToast('Verification Failed', msg);
        }
    }, [authenticating, unlockVault, navigateToDestination]);

    // Trigger system lock screen smoothly right after page mounts
    useEffect(() => {
        if (hasPromptedRef.current) return;
        hasPromptedRef.current = true;

        const timer = setTimeout(() => {
            handleSystemUnlock();
        }, 250);

        return () => clearTimeout(timer);
    }, [handleSystemUnlock]);

    const handleOpenDeviceSecuritySettings = async () => {
        try {
            if (Platform.OS === 'android') {
                await Linking.sendIntent('android.settings.SECURITY_SETTINGS');
            } else {
                await Linking.openSettings();
            }
        } catch {
            await Linking.openSettings();
        }
    };

    const handleGoBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('MainTabs', { screen: 'Home' });
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            {/* Header */}
            <View style={styles.headerRow}>
                <TouchableOpacity style={styles.backButton} onPress={handleGoBack} activeOpacity={0.8}>
                    <Back width={16} height={16} fill={theme.textPrimary} />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Vault Security</Text>

                <View style={styles.headerSpacer} />
            </View>

            {/* Center Security Card */}
            <View style={styles.contentWrapper}>
                <View style={styles.card}>
                    <Text style={styles.title}>Verify System Lock</Text>
                    <Text style={styles.subtitle}>
                        For your privacy, verify your phone&apos;s screen lock (PIN, Pattern, Password, or Fingerprint) before viewing your saved passwords.
                    </Text>
                    {/* Feedback / Error Banner */}
                    {statusMessage ? (
                        <View style={styles.alertBox}>
                            <Text style={styles.alertText}>{statusMessage}</Text>
                        </View>
                    ) : null}

                    {/* Action Buttons */}
                    <TouchableOpacity
                        style={[styles.primaryButton, authenticating && styles.disabledButton]}
                        onPress={handleSystemUnlock}
                        disabled={authenticating}
                        activeOpacity={0.85}
                    >
                        {authenticating ? (
                            <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                            <Text style={styles.primaryButtonText}>
                                {statusMessage ? 'Try Again with System Lock' : 'Unlock with System Lock'}
                            </Text>
                        )}
                    </TouchableOpacity>

                    {noDeviceLock && (
                        <TouchableOpacity
                            style={styles.settingsButton}
                            onPress={handleOpenDeviceSecuritySettings}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.settingsButtonText}>Open Phone Security Settings</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={handleGoBack}
                        disabled={authenticating}
                        activeOpacity={0.75}
                    >
                        <Text style={styles.cancelButtonText}>Cancel & Go Back</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default PasswordLockScreen;

const getStyles = (theme) =>
    StyleSheet.create({
        container: {
            flex: 1,
            padding: 20,
        },
        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        backButton: {
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
            justifyContent: 'center',
            alignItems: 'center',
        },
        headerTitle: {
            fontSize: 18,
            fontWeight: '700',
            color: theme.textPrimary,
        },
        headerSpacer: {
            width: 40,
            height: 40,
        },
        contentWrapper: {
            flex: 1,
            justifyContent: 'start',
            alignItems: 'center',
            paddingBottom: 24,
        },
        card: {
            width: '100%',
            borderRadius: 24,
            padding: 24,
            alignItems: 'center',
        },
        outerRing: {
            width: 96,
            height: 96,
            borderRadius: 48,
            backgroundColor: theme.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 18,
            opacity: 0.95,
        },
        innerRing: {
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: theme.surface,
            borderWidth: 1.5,
            borderColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        title: {
            fontSize: 21,
            fontWeight: '800',
            color: theme.textPrimary,
            textAlign: 'center',
        },
        subtitle: {
            fontSize: 13.5,
            color: theme.textSecondary,
            textAlign: 'center',
            lineHeight: 20,
            marginTop: 8,
            marginBottom: 16,
        },
        pillsRow: {
            flexDirection: 'row',
            gap: 8,
            marginBottom: 20,
            flexWrap: 'wrap',
            justifyContent: 'center',
        },
        pill: {
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 20,
            backgroundColor: theme.surfaceSubtle,
            borderWidth: 1,
            borderColor: theme.border,
        },
        pillText: {
            fontSize: 11.5,
            fontWeight: '600',
            color: theme.textSecondary,
        },
        alertBox: {
            width: '100%',
            marginBottom: 16,
        },
        alertText: {
            color: theme.amountGive,
            fontSize: 14,
            fontWeight: '600',
            textAlign: 'center',
            lineHeight: 18,
        },
        primaryButton: {
            width: '100%',
            height: 50,
            borderRadius: 12,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        disabledButton: {
            opacity: 0.7,
        },
        primaryButtonText: {
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: '700',
        },
        settingsButton: {
            width: '100%',
            height: 46,
            borderRadius: 12,
            backgroundColor: theme.primaryLight,
            borderWidth: 1,
            borderColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
        },
        settingsButtonText: {
            color: theme.primary,
            fontSize: 13.5,
            fontWeight: '700',
        },
        cancelButton: {
            marginTop: 14,
            paddingVertical: 8,
            paddingHorizontal: 16,
        },
        cancelButtonText: {
            color: theme.textMuted,
            fontSize: 13.5,
            fontWeight: '600',
        },
    });
