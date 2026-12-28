export const APP_INFO = {
  name: 'Khata', tagline: 'Personal Money Ledger & Password Vault App',
  supportEmail: 'rohitmaroth3@gmail.com',
  githubUrl: 'https://github.com/rohitkumawattt/KhataApp',
  copyright: '© 2026 Khata. All rights reserved.',
};

export const LANDING_BENEFITS = [
  {
    title: 'Instant per-person net balance',
    description:
      'Every contact shows total receivables, total payables, and net balance automatically as you add or settle entries.',
  },
  {
    title: 'Custom entry dates and notes',
    description:
      'Backdate or log exact transaction dates with up to 250-character notes so your history stays accurate.',
  },
  {
    title: 'Settled entries stay archived',
    description:
      'Mark completed records as settled to keep active balances clean while preserving a separate settled history.',
  },
  {
    title: 'AES-256 vault & OS biometric lock',
    description:
      'On Android, vault credentials are encrypted with AES-256 and gated behind your device fingerprint, face, or PIN lock.',
  },
];

export const LANDING_FAQS = [
  {
    question: 'Is Khata free to use?',
    answer:
      'Yes, Khata is currently completely free to use—including registration, saving records, adding entries, and storing passwords in the AES-256 Vault. A Pro version with extra features will be launching soon.',
  },
  {
    question: 'Will my data be safe if I change or lose my phone?',
    answer:
      'Yes. Your ledger entries and encrypted password vault are securely synced to your account. Just log in with your email and password on your new Android device to get everything back.',
  },
  {
    question: 'How are passwords and biometric lock handled?',
    answer:
      'Passwords saved in the Android Password Vault are encrypted with AES-256 before being stored. Biometric or PIN checks run on your phone’s operating system and are never sent to our servers.',
  },
  {
    question: 'How do Android updates work?',
    answer:
      'New APK builds are listed on the Download page with their version number and changelog so you can install updates when available. And also inform you on app.',
  },
  {
    question: 'Can I delete my records or account?',
    answer:
      "You can delete individual entries, contacts, or saved passwords inside the app anytime but you can't delete settled account. For full account deletion, write to rohitmaroth3@gmail.com.",
  },
];

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last Updated: December 2026',
    intro:
      'This policy explains what information Khata collects, how it is protected, and how you can remove your data.',
    sections: [
      {
        heading: '1. Information we collect',
        body: 'When you create a Khata account, we store your name, email address, and hashed password. As you use the app, we store the contacts, ledger entries (amounts, dates, notes), and optional Android Password Vault entries you add.',
      },
      {
        heading: '2. AES-256 encryption and device biometrics',
        body: 'Credentials saved in the Android Password Vault are encrypted using AES-256 before storage. Device biometric or PIN prompts are handled locally by your phone’s operating system; biometric data is never sent to or stored on our servers.',
      },
      {
        heading: '3. Email OTP usage',
        body: 'Your email address is used for account verification, password resets, and security alerts via 4-digit One-Time Passwords (OTPs). We do not send marketing spam.',
      },
      {
        heading: '4. No third-party data selling',
        body: 'We do not sell, rent, or trade your financial or personal records to advertisers or third parties. Infrastructure providers (database hosting, image storage, transactional email) are used solely to run the service.',
      },
      {
        heading: '5. Account and data deletion',
        body: 'You can delete entries, contacts, or vault passwords directly in the app at any time. To permanently delete your account and associated records, email rohitmaroth3@gmail.com.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Last Updated: December 2026',
    intro:
      'By using the Khata website or Android application, you agree to the terms below.',
    sections: [
      {
        heading: '1. Acceptance of terms',
        body: 'By creating an account or installing Khata, you agree to these Terms & Conditions. If you do not agree, please discontinue use of the service.',
      },
      {
        heading: '2. Account responsibility',
        body: 'You are responsible for keeping your password, email OTPs, and device screen lock private. Maintain access to your registered email for verification and password recovery.',
      },
      {
        heading: '3. Personal record-keeping tool',
        body: 'Khata is a personal ledger and utility app for recording money lent or borrowed and storing personal passwords. It does not transfer real money, provide banking services, or offer financial or legal advice.',
      },
      {
        heading: '4. Acceptable use',
        body: 'Do not attempt to bypass authentication or security controls, upload harmful files, or misuse the platform.',
      },
      {
        heading: '5. Availability and updates',
        body: 'Khata is provided on an "as-is" basis. We may update features and these terms over time; continued use after updates means you accept the revised terms.',
      },
    ],
  },
};
