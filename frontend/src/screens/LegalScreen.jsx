import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Back } from '../assets/index.js';

const LEGAL_CONTENT = {
    privacy: {
        title: 'Privacy Policy',
        updated: 'Last Updated: December 2026',
        sections: [
            {
                heading: '1. Information We Collect',
                body: 'When you create an account on Vaulto (Khata), we collect your name, email address, and encrypted authentication credentials. When you use the app, we store the ledger entries (contact names, amounts, notes, dates) and password vault records (title, username, password, category, notes) that you choose to save.',
            },
            {
                heading: '2. How We Protect Your Data',
                body: 'All passwords stored in the Password Vault are encrypted using AES-256 encryption before being saved to our database. Sensitive screens can be protected using your device’s native biometric lock (Fingerprint, Face Unlock, or Device PIN/Pattern). Biometric data is processed strictly by your phone’s operating system and is never sent to or stored on our servers.',
            },
            {
                heading: '3. Email OTP & Communications',
                body: 'Your email address is used strictly for account verification, password resets, and important security alerts via One-Time Passwords (OTPs). We do not send spam or sell your email address to third parties.',
            },
            {
                heading: '4. Data Sharing & Third Parties',
                body: 'We do not sell, rent, or trade your personal, financial, or credential data to advertisers or third parties. We only rely on secure infrastructure providers (such as cloud database hosting and transactional email APIs) strictly to operate the app.',
            },
            {
                heading: '5. Account & Data Deletion',
                body: 'You can delete individual ledger entries or saved passwords directly inside the app at any time. To permanently delete your account and all associated data, contact us at the email listed below.',
            },
            {
                heading: '6. Contact Us',
                body: 'For any privacy-related questions or deletion requests, reach out at: rohitmaroth3@gmail.com',
            },
        ],
    },
    terms: {
        title: 'Terms & Conditions',
        updated: 'Last Updated: December 2026',
        sections: [
            {
                heading: '1. Acceptance of Terms',
                body: 'By downloading, installing, or using Vaulto (Khata), you agree to be bound by these Terms & Conditions. If you do not agree, please discontinue use of the application.',
            },
            {
                heading: '2. User Responsibility & Security',
                body: 'You are responsible for maintaining the confidentiality of your login credentials, email OTPs, and device screen lock. Because we use encrypted storage, losing access to your registered email or device lock may restrict access to certain features.',
            },
            {
                heading: '3. Personal Record-Keeping Only',
                body: 'Vaulto (Khata) is a personal utility tool designed to help you track informal lending/borrowing records and manage personal passwords. The app does not process real money transfers, provide banking services, or offer legal/financial advice.',
            },
            {
                heading: '4. Prohibited Use',
                body: 'You agree not to misuse the app, attempt to bypass authentication/security layers, upload malicious content, or store illegal information.',
            },
            {
                heading: '5. Service Availability & Liability',
                body: 'While we strive to keep your data safe and the service available, the app is provided on an "as-is" basis. We are not liable for any indirect loss resulting from unauthorized access caused by a compromised device, forgotten credentials, or temporary server downtime.',
            },
            {
                heading: '6. Updates to These Terms',
                body: 'We may update these Terms & Conditions as new features are added. Continued use of the app after updates means you accept the revised terms.',
            },
        ],
    },
};

const LegalScreen = ({ navigation, route }) => {
    const { theme } = useTheme();
    const styles = getStyles(theme);
    const type = route?.params?.type === 'terms' ? 'terms' : 'privacy';
    const content = LEGAL_CONTENT[type];

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('MainTabs'))}
                >
                    <Back width={16} height={16} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>{content.title}</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Content */}
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
                <Text style={[styles.updatedText, { color: theme.textMuted }]}>{content.updated}</Text>

                {content.sections.map((section, index) => (
                    <View key={index} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                        <Text style={[styles.heading, { color: theme.textPrimary }]}>{section.heading}</Text>
                        <Text style={[styles.body, { color: theme.textSecondary }]}>{section.body}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

export default LegalScreen;

const getStyles = (theme) =>
    StyleSheet.create({
        container: {
            flex: 1,
            padding: 20,
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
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
        },
        headerTitle: {
            fontSize: 18,
            fontWeight: '700',
        },
        updatedText: {
            fontSize: 12,
            marginBottom: 14,
            fontStyle: 'italic',
        },
        card: {
            padding: 16,
            borderRadius: 14,
            borderWidth: 1,
            marginBottom: 12,
        },
        heading: {
            fontSize: 15,
            fontWeight: '700',
            marginBottom: 6,
        },
        body: {
            fontSize: 13.5,
            lineHeight: 20,
        },
    });