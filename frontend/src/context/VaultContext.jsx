import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useAuth } from './AuthContext';

const VaultContext = createContext(null);

export const VaultProvider = ({ children }) => {
    const { accessToken } = useAuth();
    const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
    const appStateRef = useRef(AppState.currentState);

    // Always lock when user logs out or session resets
    useEffect(() => {
        if (!accessToken) {
            setIsVaultUnlocked(false);
        }
    }, [accessToken]);

    // Auto-lock vault immediately whenever the app goes to background (minimized / screen locked)
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            if (appStateRef.current !== 'background' && nextAppState === 'background') {
                setIsVaultUnlocked(false);
            }
            appStateRef.current = nextAppState;
        });

        return () => {
            subscription.remove();
        };
    }, []);

    const unlockVault = useCallback(() => {
        setIsVaultUnlocked(true);
    }, []);

    const lockVault = useCallback(() => {
        setIsVaultUnlocked(false);
    }, []);

    return (
        <VaultContext.Provider
            value={{
                isVaultUnlocked,
                unlockVault,
                lockVault,
            }}
        >
            {children}
        </VaultContext.Provider>
    );
};

export const useVault = () => {
    const context = useContext(VaultContext);
    if (!context) {
        throw new Error('useVault must be used within a VaultProvider');
    }
    return context;
};
