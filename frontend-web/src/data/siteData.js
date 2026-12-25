export const APP_INFO = {
  name: 'Khata',
  tagline: 'Personal Money & Ledger App',
  supportEmail: 'rohitmaroth3@gmail.com',
  githubUrl: 'https://github.com/rohitkumawattt/KhataApp',
  copyright: '© 2026 Khata. All rights reserved.',
};

export const LATEST_RELEASE = {
  version: '2.0.0',
  tag: 'v2.0.0',
  releaseDate: 'December 2026',
  minAndroid: 'Android 7.0+',
  apkSize: (import.meta.env.VITE_APK_SIZE || '').trim(),
  apkUrl: (import.meta.env.VITE_APK_URL || '').trim(),
  whatsNew: [
    'Custom entry dates now save accurately instead of defaulting to today.',
    'Pasting +91 phone numbers strips the country code automatically before the 10-digit limit.',
    'Unified Khata branding across welcome, auth, settings, and lock prompts.',
    'Added Privacy Policy and Terms & Conditions screens in Settings.',
    'Includes AES-256 encrypted Password Vault protected by device screen lock on Android.',
  ],
};

export const PREVIOUS_RELEASES = [
  {
    version: '1.2.0',
    releaseDate: 'November 2026',
    apkUrl: '',
    highlights: [
      'Added AES-256 Password Vault with device lock verification.',
      'Improved email OTP verification and password reset flow.',
    ],
  },
  {
    version: '1.0.0',
    releaseDate: 'October 2026',
    apkUrl: '',
    highlights: [
      'Initial Android release with person accounts and credit/debit ledger.',
      'Settled entries archive and cloud sync across devices.',
    ],
  },
];

export const LANDING_PROBLEMS = [
  {
    title: 'Forgetting informal loans',
    description:
      'Small amounts lent to friends, roommates, or customers slip out of memory when they are not written down immediately.',
  },
  {
    title: 'Manual total calculations',
    description:
      'Paper notebooks force you to re-add old pages every time someone pays part of their balance.',
  },
  {
    title: 'Missing dates and context',
    description:
      'Scattered chat messages make it hard to check the exact date or reason behind an entry weeks later.',
  },
  {
    title: 'Unsecured password notes',
    description:
      'Saving personal logins in plain notes apps or paper slips leaves sensitive credentials exposed.',
  },
];

export const LANDING_FEATURES = [
  {
    id: 'khata-ledger',
    title: 'Contact-wise ledger',
    description:
      'Keep a separate balance for every person you transact with. See at a glance who owes you and whom you need to pay.',
  },
  {
    id: 'cloud-sync',
    title: 'Web and Android sync',
    description:
      'Add an entry from your phone or check balances from a computer. Your contacts and entries stay synced through one account.',
  },
  {
    id: 'password-vault',
    title: 'Encrypted password vault (Android)',
    description:
      'Save personal logins inside the Android app, encrypted with AES-256 before storage so sensitive details stay off plain notes.',
  },
  {
    id: 'biometric-security',
    title: 'OTP verification & device lock',
    description:
      'Accounts are verified via 4-digit email OTP, and the Android vault uses your phone’s native fingerprint, face, or PIN lock.',
  },
];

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

export const LANDING_EXPECTATIONS = [
  {
    audience: 'Friends & Roommates',
    summary: 'Split rent, groceries, and trip expenses without awkward guesswork.',
    detail: 'Log every shared payment with a short note and check the net balance in seconds.',
  },
  {
    audience: 'Local Shopkeepers',
    summary: 'Replace paper udhar registers with searchable customer accounts.',
    detail: 'Filter by You Will Get, You Will Give, or Settled, and call contacts directly from Android.',
  },
  {
    audience: 'Freelancers & Personal Use',
    summary: 'Track client advances, small payables, and private logins together.',
    detail: 'Review monthly cashflow charts on the web and protect sensitive passwords in the Android vault.',
  },
];

export const LANDING_OFFER = {
  planName: 'Personal Ledger & Vault',
  price: '₹0',
  priceLabel: 'Free across Web & Android',
  included: [
    'Unlimited person accounts and ledger entries',
    'Web dashboard with cashflow charts and CSV-free quick search',
    'Android app with one-tap contact calling and settled archive',
    'AES-256 encrypted Password Vault protected by device lock (Android)',
    '4-digit email OTP verification and password reset',
  ],
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Create your account',
    description:
      'Register on the web or Android app with your email and verify your 4-digit OTP.',
  },
  {
    step: '2',
    title: 'Add a person',
    description:
      'Save a contact with their name and optional phone number or address note.',
  },
  {
    step: '3',
    title: 'Record and settle entries',
    description:
      'Log money given or received with a date and note, then mark entries settled once paid.',
  },
];

export const LANDING_FAQS = [
  {
    question: 'Is Khata free to use?',
    answer:
      'Yes. You can create an account, add contacts and entries on the web and Android app, and use the Android password vault at no cost.',
  },
  {
    question: 'Can I manage my Khata from both my phone and browser?',
    answer:
      'Yes. Log in with the same email and password on the website or the Android app to view and update the same person accounts and transactions.',
  },
  {
    question: 'How are passwords and biometric lock handled?',
    answer:
      'Passwords saved in the Android Password Vault are encrypted with AES-256 before being stored. Biometric or PIN checks run on your phone’s operating system and are never sent to our servers.',
  },
  {
    question: 'How do Android updates work?',
    answer:
      'New APK builds are listed on the Download page with their version number and changelog so you can install updates when available.',
  },
  {
    question: 'Can I delete my records or account?',
    answer:
      'You can delete individual entries, contacts, or saved passwords inside the app anytime. For full account deletion, write to rohitmaroth3@gmail.com.',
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
