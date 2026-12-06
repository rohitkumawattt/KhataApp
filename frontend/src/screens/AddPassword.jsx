import {
    ActivityIndicator,
    AppState,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { useIsFocused } from '@react-navigation/native';
import { Button, Dialog, Portal } from 'react-native-paper';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useVault } from '../context/VaultContext';
import { Back, Trash, Eye, EyeCrossed } from '../assets';
import { showErrorToast, showInfoToast, showSuccessToast } from '../utils/toast';

const accountCategoryOptions = [
    { id: 1, name: 'Social' },
    { id: 2, name: 'Banking' },
    { id: 3, name: 'Work' },
    { id: 4, name: 'Other' },
];

const AddPassword = ({ navigation, route }) => {
    const { theme } = useTheme();
    const styles = getStyles(theme);
    const { BASE_URL, accessToken } = useAuth();
    const { isVaultUnlocked, lockVault } = useVault();
    const isFocused = useIsFocused();
    const wasBackgroundRef = useRef(false);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            if (nextAppState === 'background') {
                wasBackgroundRef.current = true;
                return;
            }

            if (nextAppState === 'active' && wasBackgroundRef.current) {
                wasBackgroundRef.current = false;
                if (isFocused) {
                    lockVault();
                    navigation.navigate('PasswordLock', {
                        targetRoute: 'AddPassword',
                        targetParams: route?.params,
                    });
                }
            }
        });

        return () => {
            subscription.remove();
        };
    }, [isFocused, lockVault, navigation, route?.params]);

    const { passwordEntry } = route?.params || {};
    const isEditMode = Boolean(passwordEntry?._id);

    const [loading, setLoading] = useState(false);
    const [accountName, setAccountName] = useState(passwordEntry?.title || '');
    const [accountUsernameOrEmail, setAccountUsernameOrEmail] = useState(passwordEntry?.username || '');
    const [accountPassword, setAccountPassword] = useState(passwordEntry?.password || '');
    const [showPassword, setShowPassword] = useState(false);
    const [accountCategory, setAccountCategory] = useState(passwordEntry?.category || 'Social');
    const [showGeneratorHint, setShowGeneratorHint] = useState(false);
    const [errors, setErrors] = useState({});

    // Delete Confirmation Dialog State
    const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const clearError = (field) => {
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: '' }));
        }
    };

    // Strong Password Generator Function
    const handleGenerateStrongPassword = () => {
        const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lower = 'abcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        const symbols = '@#$%&*!?';
        const allChars = upper + lower + numbers + symbols;

        let generated =
            upper[Math.floor(Math.random() * upper.length)] +
            lower[Math.floor(Math.random() * lower.length)] +
            numbers[Math.floor(Math.random() * numbers.length)] +
            symbols[Math.floor(Math.random() * symbols.length)];

        for (let i = 4; i < 14; i++) {
            generated += allChars[Math.floor(Math.random() * allChars.length)];
        }

        generated = generated
            .split('')
            .sort(() => 0.5 - Math.random())
            .join('');

        setAccountPassword(generated);
        setShowPassword(true);
        clearError('password');
        showInfoToast('Strong Password Generated', '14-character secure password created.');
    };

    const handleSavePassword = async () => {
        if (!isVaultUnlocked) {
            navigation.navigate('PasswordLock', {
                targetRoute: 'AddPassword',
                targetParams: route?.params,
            });
            return;
        }

        const nextErrors = {};
        if (!accountName.trim()) {
            nextErrors.accountName = 'Account name is required.';
        }
        if (!accountUsernameOrEmail.trim()) {
            nextErrors.username = 'Username or email is required.';
        }
        if (!accountPassword.trim()) {
            nextErrors.password = 'Password is required.';
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            showErrorToast('Missing Fields', 'Please fill in all required fields.');
            return;
        }

        try {
            setLoading(true);
            const payload = {
                title: accountName.trim(),
                username: accountUsernameOrEmail.trim(),
                password: accountPassword,
                category: accountCategory,
            };

            const config = {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            };

            const response = isEditMode
                ? await axios.put(
                      `${BASE_URL}/passwords/update-password/${passwordEntry._id}`,
                      payload,
                      config
                  )
                : await axios.post(`${BASE_URL}/passwords/add-password`, payload, config);

            if (response.data?.success) {
                showSuccessToast(
                    isEditMode ? 'Password Updated' : 'Password Saved',
                    response.data?.message ||
                        (isEditMode
                            ? 'Password details updated securely.'
                            : 'Password encrypted and saved to your vault.')
                );
                if (navigation.canGoBack()) {
                    navigation.goBack();
                } else {
                    navigation.navigate('MainTabs');
                }
            } else {
                showErrorToast('Failed', response.data?.message || 'Unable to save password.');
            }
        } catch (error) {
            const msg =
                error.response?.data?.message ||
                error.message ||
                'Something went wrong. Please try again.';
            showErrorToast('Save Failed', msg);
        } finally {
            setLoading(false);
        }
    };

    const handleDeletePassword = async () => {
        if (!passwordEntry?._id) return;

        if (!isVaultUnlocked) {
            setDeleteDialogVisible(false);
            navigation.navigate('PasswordLock', {
                targetRoute: 'AddPassword',
                targetParams: route?.params,
            });
            return;
        }

        try {
            setDeleteLoading(true);
            const response = await axios.delete(
                `${BASE_URL}/passwords/delete-password/${passwordEntry._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            if (response.data?.success) {
                setDeleteDialogVisible(false);
                showSuccessToast('Deleted', response.data?.message || 'Password deleted successfully!');
                if (navigation.canGoBack()) {
                    navigation.goBack();
                } else {
                    navigation.navigate('MainTabs');
                }
            }
        } catch (error) {
            const msg = error.response?.data?.message || 'Failed to delete password.';
            showErrorToast('Delete Failed', msg);
        } finally {
            setDeleteLoading(false);
        }
    };

    return (
        <View style={{ flex: 1, padding: 20, backgroundColor: theme.background }}>
            {/* Header */}
            <View style={styles.headerRow}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => {
                        if (navigation.canGoBack()) {
                            navigation.goBack();
                        } else {
                            navigation.navigate('MainTabs');
                        }
                    }}
                >
                    <Back width={16} height={16} fill={theme.textPrimary} />
                </TouchableOpacity>

                <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
                    {isEditMode ? 'Update Password' : 'Add Password'}
                </Text>

                {isEditMode ? (
                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => setDeleteDialogVisible(true)}
                        disabled={loading}
                    >
                        <Trash width={18} height={18} fill={theme.amountGive} />
                    </TouchableOpacity>
                ) : (
                    <View style={styles.headerPlaceholder} />
                )}
            </View>

            <KeyboardAvoidingView
                style={{ flex: 1, backgroundColor: theme.background }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 40 }}
                >
                    {/* Account Name Input */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Account Name</Text>
                        <View
                            style={[
                                styles.nameInputWrapper,
                                errors.accountName && { borderColor: theme.amountGive },
                            ]}
                        >
                            <TextInput
                                style={styles.nameInput}
                                placeholder="e.g. Google, HDFC Bank, GitHub..."
                                placeholderTextColor={theme.textMuted}
                                value={accountName}
                                editable={!loading}
                                onChangeText={(text) => {
                                    setAccountName(text);
                                    clearError('accountName');
                                }}
                            />
                        </View>
                        {errors.accountName ? (
                            <Text style={styles.errorText}>{errors.accountName}</Text>
                        ) : null}
                    </View>

                    {/* Account Username / Email Input */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Username / Email</Text>
                        <View
                            style={[
                                styles.nameInputWrapper,
                                errors.username && { borderColor: theme.amountGive },
                            ]}
                        >
                            <TextInput
                                style={styles.nameInput}
                                placeholder="Enter username or email..."
                                placeholderTextColor={theme.textMuted}
                                value={accountUsernameOrEmail}
                                editable={!loading}
                                onChangeText={(text) => {
                                    setAccountUsernameOrEmail(text);
                                    clearError('username');
                                }}
                                autoCapitalize="none"
                            />
                        </View>
                        {errors.username ? (
                            <Text style={styles.errorText}>{errors.username}</Text>
                        ) : null}
                    </View>

                    {/* Password Input + Generator Icon + Question Mark Help */}
                    <View style={styles.inputGroup}>
                        <View style={styles.passwordLabelRow}>
                            <Text style={[styles.label, { marginBottom: 0 }]}>Password</Text>

                            <TouchableOpacity
                                style={styles.helpIconBtn}
                                onPress={() => setShowGeneratorHint((prev) => !prev)}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.helpIconText}>?</Text>
                            </TouchableOpacity>
                        </View>

                        {showGeneratorHint && (
                            <View style={styles.hintBanner}>
                                <Text style={styles.hintText}>
                                    Tap the ⚡ icon on the right to auto-generate a secure 14-character strong password.
                                </Text>
                            </View>
                        )}

                        <View style={styles.passwordRow}>
                            <View
                                style={[
                                    styles.inputContainer,
                                    { flex: 1 },
                                    errors.password && { borderColor: theme.amountGive },
                                ]}
                            >
                                <TextInput
                                    style={[styles.input, { color: theme.textPrimary }]}
                                    placeholder="Enter password..."
                                    placeholderTextColor={theme.textMuted}
                                    value={accountPassword}
                                    editable={!loading}
                                    onChangeText={(text) => {
                                        setAccountPassword(text);
                                        clearError('password');
                                    }}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                                <TouchableOpacity
                                    style={styles.eyeBtn}
                                    onPress={() => setShowPassword(!showPassword)}
                                    activeOpacity={0.7}
                                >
                                    {showPassword ? (
                                        <Eye width={16} height={16} fill={theme.icon} />
                                    ) : (
                                        <EyeCrossed width={16} height={16} fill={theme.icon} />
                                    )}
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.generateIconBtn}
                                onPress={handleGenerateStrongPassword}
                                activeOpacity={0.8}
                                disabled={loading}
                            >
                                <Text style={styles.generateIconSymbol}>⚡</Text>
                            </TouchableOpacity>
                        </View>
                        {errors.password ? (
                            <Text style={styles.errorText}>{errors.password}</Text>
                        ) : null}
                    </View>

                    {/* Account Category */}
                    <Text style={styles.label}>Account Category</Text>
                    <View style={styles.typeContainer}>
                        <FlatList
                            data={accountCategoryOptions}
                            keyExtractor={(item) => item.id.toString()}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ gap: 10, paddingVertical: 2 }}
                            renderItem={({ item }) => {
                                const isSelected = accountCategory === item.name;
                                return (
                                    <TouchableOpacity
                                        style={[
                                            styles.typeButton,
                                            isSelected && styles.categoryActiveButton,
                                        ]}
                                        onPress={() => setAccountCategory(item.name)}
                                        disabled={loading}
                                        activeOpacity={0.8}
                                    >
                                        <Text
                                            style={[
                                                styles.typeText,
                                                isSelected && styles.categoryActiveText,
                                            ]}
                                        >
                                            {item.name}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            }}
                        />
                    </View>

                    {/* Submit Button */}
                    <TouchableOpacity
                        style={[styles.addButton, loading && { opacity: 0.7 }]}
                        onPress={handleSavePassword}
                        disabled={loading}
                        activeOpacity={0.85}
                    >
                        {loading ? (
                            <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                            <Text style={styles.addButtonText}>
                                {isEditMode ? 'Update Password' : '+ Save Password'}
                            </Text>
                        )}
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Delete Confirmation Paper Dialog */}
            <Portal>
                <Dialog
                    visible={deleteDialogVisible}
                    onDismiss={() => {
                        if (!deleteLoading) setDeleteDialogVisible(false);
                    }}
                    style={{ backgroundColor: theme.surface, borderRadius: 18 }}
                >
                    <Dialog.Title style={{ color: theme.textPrimary, fontWeight: 'bold' }}>
                        Delete Password?
                    </Dialog.Title>
                    <Dialog.Content>
                        <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 20 }}>
                            Are you sure you want to delete{' '}
                            <Text style={{ fontWeight: '700', color: theme.textPrimary }}>
                                {passwordEntry?.title}
                            </Text>
                            ? This action cannot be undone.
                        </Text>
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button
                            onPress={() => setDeleteDialogVisible(false)}
                            textColor={theme.textMuted}
                            disabled={deleteLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            onPress={handleDeletePassword}
                            loading={deleteLoading}
                            disabled={deleteLoading}
                            textColor={theme.amountGive}
                        >
                            Delete
                        </Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </View>
    );
};

export default AddPassword;

const getStyles = (theme) =>
    StyleSheet.create({
        headerRow: {
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
        },
        headerTitle: {
            flex: 1,
            textAlign: 'center',
            fontSize: 18,
            fontWeight: '700',
            marginBottom: 16,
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
            marginBottom: 16,
        },
        deleteButton: {
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: theme.amountGiveBg,
            borderWidth: 1,
            borderColor: theme.amountGive,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16,
        },
        headerPlaceholder: {
            width: 40,
            height: 40,
            marginBottom: 16,
        },
        inputGroup: {
            marginBottom: 20,
        },
        label: {
            fontSize: 14,
            fontWeight: '600',
            color: theme.textPrimary,
            marginBottom: 8,
        },
        errorText: {
            fontSize: 12,
            color: theme.amountGive,
            marginTop: 5,
            fontWeight: '500',
        },
        passwordLabelRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
        },
        helpIconBtn: {
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: theme.primaryLight,
            borderWidth: 1,
            borderColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        helpIconText: {
            fontSize: 12,
            fontWeight: '800',
            color: theme.primary,
        },
        hintBanner: {
            backgroundColor: theme.primaryLight,
            borderWidth: 1,
            borderColor: theme.primary,
            borderRadius: 10,
            paddingHorizontal: 12,
            paddingVertical: 8,
            marginBottom: 10,
        },
        hintText: {
            fontSize: 12,
            color: theme.textPrimary,
            lineHeight: 17,
        },
        nameInputWrapper: {
            borderWidth: 1,
            borderColor: theme.border,
            borderRadius: 12,
            backgroundColor: theme.surface,
        },
        nameInput: {
            height: 50,
            paddingHorizontal: 14,
            fontSize: 15,
            color: theme.textPrimary,
        },
        passwordRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },
        inputContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.border,
            borderRadius: 12,
            backgroundColor: theme.surface,
            height: 50,
        },
        input: {
            flex: 1,
            fontSize: 15,
            paddingVertical: 0,
            marginLeft: 12,
        },
        eyeBtn: {
            padding: 8,
            marginRight: 4,
        },
        generateIconBtn: {
            width: 50,
            height: 50,
            borderRadius: 12,
            backgroundColor: theme.primaryLight,
            borderWidth: 1,
            borderColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        generateIconSymbol: {
            fontSize: 20,
        },
        typeContainer: {
            marginBottom: 24,
        },
        typeButton: {
            height: 44,
            minWidth: 82,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.surface,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 16,
        },
        categoryActiveButton: {
            backgroundColor: theme.primaryLight,
            borderColor: theme.primary,
        },
        typeText: {
            fontSize: 14,
            fontWeight: '600',
            color: theme.textSecondary,
        },
        categoryActiveText: {
            color: theme.primary,
            fontWeight: '700',
        },
        addButton: {
            height: 52,
            borderRadius: 14,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
        },
        addButtonText: {
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: '700',
        },
    });
