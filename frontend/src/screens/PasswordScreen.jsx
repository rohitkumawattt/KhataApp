import {
    ActivityIndicator,
    AppState,
    Clipboard,
    FlatList,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { Button, Dialog, Divider, Menu, Portal } from 'react-native-paper';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useVault } from '../context/VaultContext';
import {
    Back,
    Copy,
    Eye,
    EyeCrossed,
    Lock,
    PlusBtn,
    Search,
    ThreeDots,
    Trash,
    Update,
} from '../assets/index.js';
import { showErrorToast, showInfoToast, showSuccessToast } from '../utils/toast.js';

const CATEGORY_FILTERS = ['All', 'Social', 'Banking', 'Work', 'Other'];

const PasswordScreen = ({ navigation }) => {
    const { theme } = useTheme();
    const styles = getStyles(theme);
    const { BASE_URL, accessToken } = useAuth();
    const { isVaultUnlocked, lockVault } = useVault();
    const isFocused = useIsFocused();
    const wasBackgroundRef = useRef(false);

    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [visiblePasswordId, setVisiblePasswordId] = useState(null);

    // Menus & Dialogs
    const [headerMenuVisible, setHeaderMenuVisible] = useState(false);
    const [activeCardMenuId, setActiveCardMenuId] = useState(null);
    const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
    const [entryToDelete, setEntryToDelete] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const openSystemLockPage = useCallback(() => {
        navigation.navigate('PasswordLock', {
            targetRoute: 'MainTabs',
            targetParams: { screen: 'Password' },
        });
    }, [navigation]);

    const fetchPasswords = useCallback(
        async (isPullRefresh = false) => {
            // Security guard: never call get-password API unless system lock is verified
            if (!accessToken || !isVaultUnlocked) {
                setEntries([]);
                setLoading(false);
                setRefreshing(false);
                return;
            }

            try {
                if (!isPullRefresh) setLoading(true);
                const response = await axios.get(`${BASE_URL}/passwords/get-password`, {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                });

                if (response.data?.success) {
                    setEntries(response.data.passwords || []);
                } else {
                    setEntries([]);
                }
            } catch (error) {
                const msg =
                    error.response?.data?.message ||
                    error.message ||
                    'Failed to load passwords.';
                showErrorToast('Fetch Failed', msg);
            } finally {
                setLoading(false);
                setRefreshing(false);
            }
        },
        [BASE_URL, accessToken, isVaultUnlocked]
    );

    useFocusEffect(
        useCallback(() => {
            if (isVaultUnlocked) {
                fetchPasswords(false);
            } else {
                setEntries([]);
            }
        }, [isVaultUnlocked, fetchPasswords])
    );

    // Clear sensitive data from state immediately when locked
    useEffect(() => {
        if (!isVaultUnlocked) {
            setEntries([]);
            setVisiblePasswordId(null);
            setHeaderMenuVisible(false);
            setActiveCardMenuId(null);
            setDeleteDialogVisible(false);
        }
    }, [isVaultUnlocked]);

    // When returning to PasswordScreen from minimized/background state, lock and prompt System Lock page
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
                    openSystemLockPage();
                }
            }
        });

        return () => {
            subscription.remove();
        };
    }, [isFocused, lockVault, openSystemLockPage]);

    const handleRefresh = () => {
        if (!isVaultUnlocked) {
            setRefreshing(false);
            openSystemLockPage();
            return;
        }
        setRefreshing(true);
        fetchPasswords(true);
    };

    const filteredEntries = useMemo(() => {
        return entries.filter((item) => {
            const matchesCategory =
                selectedCategory === 'All' ||
                (item.category || 'Social').toLowerCase() === selectedCategory.toLowerCase();

            if (!matchesCategory) return false;
            if (!searchQuery.trim()) return true;

            const q = searchQuery.toLowerCase().trim();
            return (
                item.title?.toLowerCase().includes(q) ||
                item.username?.toLowerCase().includes(q) ||
                item.category?.toLowerCase().includes(q)
            );
        });
    }, [entries, searchQuery, selectedCategory]);

    const handleCopyText = (text, label = 'Password') => {
        if (!text) return;
        Clipboard.setString(text);
        showSuccessToast('Copied', `${label} copied to clipboard`);
    };

    const handleConfirmDelete = async () => {
        if (!entryToDelete?._id || !isVaultUnlocked) return;

        try {
            setDeleteLoading(true);
            const response = await axios.delete(
                `${BASE_URL}/passwords/delete-password/${entryToDelete._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            if (response.data?.success) {
                setEntries((prev) => prev.filter((item) => item._id !== entryToDelete._id));
                setDeleteDialogVisible(false);
                setEntryToDelete(null);
                showSuccessToast('Deleted', response.data?.message || 'Password deleted successfully!');
            }
        } catch (error) {
            const msg = error.response?.data?.message || 'Failed to delete password.';
            showErrorToast('Delete Failed', msg);
        } finally {
            setDeleteLoading(false);
        }
    };

    const handleLockAndExit = () => {
        setHeaderMenuVisible(false);
        lockVault();
        setEntries([]);
        setVisiblePasswordId(null);
        showInfoToast('Vault Locked', 'Your password vault is now locked.');
        navigation.navigate('Home');
    };

    return (
        <View className="flex-1 p-5" style={{ backgroundColor: theme.background }}>
            {/* Header */}
            <View className="w-full flex-row items-center justify-between mb-1">
                <TouchableOpacity
                    style={styles.headerIconBtn}
                    onPress={() => {
                        if (navigation.canGoBack()) {
                            navigation.goBack();
                        } else {
                            navigation.navigate('Home');
                        }
                    }}
                >
                    <Back width={16} height={16} fill={theme.textPrimary} />
                </TouchableOpacity>

                <Text className="flex-1 text-center text-lg font-bold" style={{ color: theme.textPrimary }}>
                    Password Vault
                </Text>

                <View style={styles.headerPlaceholder}></View>
            </View>

            {/* Locked Gate Fallback (never fetches or renders passwords unless system lock verified) */}
            {!isVaultUnlocked ? (
                <View style={styles.lockedStateContainer}>
                    <Text style={styles.lockedTitle}>Vault is Locked</Text>
                    <Text style={styles.lockedSubtitle}>
                        Verify your phone&apos;s system lock (PIN, Pattern, Password, or Fingerprint) to access your saved passwords.
                    </Text>
                    <TouchableOpacity
                        style={styles.unlockButton}
                        onPress={openSystemLockPage}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.unlockButtonText}>Verify System Lock</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    {/* Search Input Bar */}
                    <View style={styles.inputContainer}>
                        <Search width={16} height={16} style={{ marginRight: 10 }} fill={theme.textMuted} />
                        <TextInput
                            style={styles.input}
                            placeholder="Search by act., username or category..."
                            placeholderTextColor={theme.textMuted}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            autoCapitalize="none"
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                                <Text style={styles.clearButtonText}>✕</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Category Filter Chips */}
                    <View style={styles.filterRowWrapper}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.filterScrollContent}
                        >
                            {CATEGORY_FILTERS.map((category) => {
                                const isActive = selectedCategory === category;
                                return (
                                    <TouchableOpacity
                                        key={category}
                                        style={[
                                            styles.filterChip,
                                            isActive && styles.filterChipActive,
                                        ]}
                                        onPress={() => setSelectedCategory(category)}
                                        activeOpacity={0.8}
                                    >
                                        <Text
                                            style={[
                                                styles.filterChipText,
                                                isActive && styles.filterChipTextActive,
                                            ]}
                                        >
                                            {category}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </View>

                    {/* Passwords List */}
                    {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={theme.primary} />
                            <Text style={[styles.emptySubtitle, { marginTop: 12 }]}>
                                Loading saved passwords...
                            </Text>
                        </View>
                    ) : (
                        <FlatList
                            data={filteredEntries}
                            showsVerticalScrollIndicator={false}
                            keyExtractor={(item) => item._id?.toString()}
                            refreshControl={
                                <RefreshControl
                                    refreshing={refreshing}
                                    onRefresh={handleRefresh}
                                    colors={[theme.primary]}
                                    tintColor={theme.primary}
                                />
                            }
                            contentContainerStyle={
                                filteredEntries.length === 0
                                    ? styles.emptyContainer
                                    : { paddingBottom: 80 }
                            }
                            ListEmptyComponent={
                                <View style={styles.emptyState}>
                                    <View style={styles.emptyIconCircle}>
                                        <Lock width={26} height={26} fill={theme.primary} />
                                    </View>
                                    <Text style={styles.emptyTitle}>No passwords found</Text>
                                    <Text style={styles.emptySubtitle}>
                                        {searchQuery || selectedCategory !== 'All'
                                            ? 'No entries match your current filter or search.'
                                            : 'Tap "+ Add Password" to safely store your first account password.'}
                                    </Text>
                                    {!searchQuery && selectedCategory === 'All' && (
                                        <TouchableOpacity
                                            style={styles.emptyAddBtn}
                                            onPress={() => navigation.navigate('AddPassword')}
                                            activeOpacity={0.85}
                                        >
                                            <Text style={styles.emptyAddBtnText}>+ Add Password</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            }
                            renderItem={({ item }) => {
                                const itemId = item._id;
                                const isVisible = visiblePasswordId === itemId;
                                const isCardMenuOpen = activeCardMenuId === itemId;

                                return (
                                    <TouchableOpacity
                                        className="flex-row items-center justify-between w-full rounded-xl p-4 my-1.5"
                                        style={styles.entryCard}
                                        activeOpacity={0.85}
                                        onPress={() =>
                                            navigation.navigate('AddPassword', { passwordEntry: item })
                                        }
                                    >
                                        <View className="flex-col flex-1 mr-3">
                                            <View className="flex-row items-center gap-2">
                                                <Text style={styles.entryName} numberOfLines={1}>
                                                    {item.title}
                                                </Text>
                                                <View
                                                    style={[
                                                        styles.categoryBadge,
                                                        { backgroundColor: theme.primaryLight },
                                                    ]}
                                                >
                                                    <Text
                                                        style={[
                                                            styles.categoryText,
                                                            { color: theme.primary },
                                                        ]}
                                                    >
                                                        {item.category || 'Social'}
                                                    </Text>
                                                </View>
                                            </View>

                                            <Text style={styles.entryUsername} numberOfLines={1}>
                                                {item.username}
                                            </Text>

                                            <Text
                                                style={[
                                                    styles.entryPassword,
                                                    {
                                                        color: isVisible
                                                            ? theme.textPrimary
                                                            : theme.textMuted,
                                                    },
                                                ]}
                                                numberOfLines={1}
                                            >
                                                {isVisible ? item.password : '••••••••••••'}
                                            </Text>
                                        </View>

                                        <View className="flex-row items-center gap-1.5">
                                            <TouchableOpacity
                                                style={styles.actionIconBtn}
                                                onPress={() =>
                                                    setVisiblePasswordId(isVisible ? null : itemId)
                                                }
                                                hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
                                            >
                                                {isVisible ? (
                                                    <EyeCrossed width={16} height={16} fill={theme.primary} />
                                                ) : (
                                                    <Eye width={16} height={16} fill={theme.icon} />
                                                )}
                                            </TouchableOpacity>

                                            <TouchableOpacity
                                                style={styles.actionIconBtn}
                                                onPress={() => handleCopyText(item.password, 'Password')}
                                                hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
                                            >
                                                <Copy width={16} height={16} fill={theme.textPrimary} />
                                            </TouchableOpacity>

                                            <Menu
                                                visible={isCardMenuOpen}
                                                onDismiss={() => setActiveCardMenuId(null)}
                                                anchor={
                                                    <TouchableOpacity
                                                        style={styles.actionIconBtn}
                                                        onPress={() => setActiveCardMenuId(itemId)}
                                                        hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
                                                    >
                                                        <ThreeDots width={16} height={16} fill={theme.icon} />
                                                    </TouchableOpacity>
                                                }
                                                contentStyle={{
                                                    borderRadius: 14,
                                                    borderWidth: 1,
                                                    borderColor: theme.border,
                                                    backgroundColor: theme.surface,
                                                    paddingVertical: 6,
                                                }}
                                            >
                                                <TouchableOpacity
                                                    style={styles.menuItem}
                                                    onPress={() => {
                                                        setActiveCardMenuId(null);
                                                        navigation.navigate('AddPassword', {
                                                            passwordEntry: item,
                                                        });
                                                    }}
                                                >
                                                    <Update width={17} height={17} fill={theme.primary} />
                                                    <Text style={styles.menuText}>Edit</Text>
                                                </TouchableOpacity>

                                                <Divider style={{ marginVertical: 4, backgroundColor: theme.border }} />

                                                <TouchableOpacity
                                                    style={styles.menuItem}
                                                    onPress={() => {
                                                        setActiveCardMenuId(null);
                                                        setEntryToDelete(item);
                                                        setDeleteDialogVisible(true);
                                                    }}
                                                >
                                                    <Trash width={17} height={17} fill={theme.amountGive} />
                                                    <Text style={[styles.menuText, { color: theme.amountGive }]}>
                                                        Delete
                                                    </Text>
                                                </TouchableOpacity>
                                            </Menu>
                                        </View>
                                    </TouchableOpacity>
                                );
                            }}
                        />
                    )}
                </>
            )}

            {/* Delete Confirmation Dialog */}
            <Portal>
                <Dialog
                    visible={deleteDialogVisible}
                    onDismiss={() => {
                        if (!deleteLoading) {
                            setDeleteDialogVisible(false);
                            setEntryToDelete(null);
                        }
                    }}
                    style={{ backgroundColor: theme.surface, borderRadius: 18 }}
                >
                    <Dialog.Title style={{ color: theme.textPrimary, fontWeight: 'bold' }}>
                        Delete Password?
                    </Dialog.Title>
                    <Dialog.Content>
                        <Text style={{ color: theme.textSecondary, fontSize: 14, lineHeight: 20 }}>
                            Are you sure you want to permanently delete{' '}
                            <Text style={{ fontWeight: '700', color: theme.textPrimary }}>
                                {entryToDelete?.title}
                            </Text>
                            ? This action cannot be undone.
                        </Text>
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button
                            onPress={() => {
                                setDeleteDialogVisible(false);
                                setEntryToDelete(null);
                            }}
                            textColor={theme.textMuted}
                            disabled={deleteLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            onPress={handleConfirmDelete}
                            loading={deleteLoading}
                            disabled={deleteLoading}
                            textColor={theme.amountGive}
                        >
                            Delete
                        </Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>

            {/* Floating Add Entry Button */}
            <TouchableOpacity
                className="absolute bottom-5 right-5 w-16 h-16 rounded-full flex justify-center items-center"
                style={{ backgroundColor: theme.primary }}
                onPress={() => navigation.navigate('AddPassword')}
            >
                <PlusBtn width={20} height={20} color={theme.surface} />
            </TouchableOpacity>
        </View>
    );
};

export default PasswordScreen;

const getStyles = (theme) =>
    StyleSheet.create({
        headerIconBtn: {
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 12,
        },
        headerPlaceholder: {
            width: 40,
            height: 40,
            marginBottom: 12,
        },
        inputContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.surfaceSubtle,
            borderWidth: 1,
            borderColor: theme.border,
            borderRadius: 12,
            paddingHorizontal: 14,
            height: 48,
            marginBottom: 12,
        },
        input: {
            flex: 1,
            fontSize: 14,
            color: theme.textPrimary,
            paddingVertical: 0,
        },
        clearButton: {
            paddingHorizontal: 6,
            paddingVertical: 4,
            marginRight: 4,
        },
        clearButtonText: {
            fontSize: 14,
            color: theme.textMuted,
            fontWeight: '600',
        },
        filterRowWrapper: {
            marginBottom: 12,
        },
        filterScrollContent: {
            gap: 8,
            paddingVertical: 2,
        },
        filterChip: {
            paddingHorizontal: 14,
            paddingVertical: 7,
            borderRadius: 20,
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
        },
        filterChipActive: {
            backgroundColor: theme.primaryLight,
            borderColor: theme.primary,
        },
        filterChipText: {
            fontSize: 12.5,
            fontWeight: '600',
            color: theme.textSecondary,
        },
        filterChipTextActive: {
            color: theme.primary,
            fontWeight: '700',
        },
        entryCard: {
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
        },
        entryName: {
            fontSize: 16,
            fontWeight: '700',
            color: theme.textPrimary,
            flexShrink: 1,
        },
        categoryBadge: {
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 6,
        },
        categoryText: {
            fontSize: 10.5,
            fontWeight: '700',
        },
        entryUsername: {
            color: theme.textSecondary,
            fontSize: 13,
            marginTop: 3,
        },
        entryPassword: {
            fontSize: 13.5,
            fontWeight: '600',
            marginTop: 5,
            letterSpacing: 0.4,
        },
        actionIconBtn: {
            width: 34,
            height: 34,
            borderRadius: 9,
            backgroundColor: theme.surfaceSubtle,
            justifyContent: 'center',
            alignItems: 'center',
        },
        menuItem: {
            flexDirection: 'row',
            alignItems: 'center',
            minWidth: 150,
            height: 42,
            gap: 10,
            paddingHorizontal: 14,
        },
        menuText: {
            fontSize: 13.5,
            fontWeight: '600',
            color: theme.textPrimary,
        },
        loadingContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        emptyContainer: {
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 40,
        },
        emptyState: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 24,
        },
        emptyIconCircle: {
            width: 58,
            height: 58,
            borderRadius: 29,
            backgroundColor: theme.primaryLight,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 14,
        },
        emptyTitle: {
            fontSize: 18,
            fontWeight: '700',
            color: theme.textPrimary,
        },
        emptySubtitle: {
            fontSize: 13.5,
            color: theme.textMuted,
            textAlign: 'center',
            marginTop: 6,
            lineHeight: 19,
        },
        emptyAddBtn: {
            marginTop: 18,
            paddingHorizontal: 20,
            paddingVertical: 11,
            borderRadius: 12,
            backgroundColor: theme.primary,
        },
        emptyAddBtnText: {
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: '700',
        },
        lockedStateContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 28,
        },
        lockedIconCircle: {
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: theme.primaryLight,
            borderWidth: 1,
            borderColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16,
        },
        lockedTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: theme.textPrimary,
        },
        lockedSubtitle: {
            fontSize: 13.5,
            color: theme.textSecondary,
            textAlign: 'center',
            marginTop: 8,
            lineHeight: 20,
            marginBottom: 22,
        },
        unlockButton: {
            paddingHorizontal: 28,
            paddingVertical: 13,
            borderRadius: 12,
            backgroundColor: theme.primary,
        },
        unlockButtonText: {
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: '700',
        },
    });
