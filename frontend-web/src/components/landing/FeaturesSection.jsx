import {
  Users,
  Scale,
  KeyRound,
  Fingerprint,
  Lock,
} from 'lucide-react';

const PEOPLE = [
  { name: 'Rahul Verma', label: "You'll get", amount: '+₹3,200', type: 'get' },
  { name: 'Neha Singh', label: "You'll give", amount: '-₹850', type: 'give' },
  { name: 'Sachin Mehta', label: "You'll get", amount: '+₹500', type: 'get' },
];

const OTP_DIGITS = ['4', '8', '2', '9'];

const LedgerVisual = () => (
  <div className="min-h-[11rem] flex flex-col justify-center gap-2">
    {PEOPLE.map((p) => (
      <div
        key={p.name}
        className="flex items-center gap-3 px-3 py-2 rounded-md border border-[#E2E8F0] dark:border-[#334155] shadow"
      >
        <span
          aria-hidden="true"
          className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full bg-[#E0F2FE] dark:bg-[#334155] text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]"
        >
          {p.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{p.name}</p>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{p.label}</p>
        </div>
        <span
          className={`text-sm font-bold tabular-nums ${p.type === 'get'
              ? 'text-[#059669] dark:text-[#34D399]'
              : 'text-[#E11D48] dark:text-[#FB7185]'
            }`}
        >
          {p.amount}
        </span>
      </div>
    ))}
  </div>
);

const NetBalanceVisual = () => (
  <div className="min-h-[11rem] flex flex-col justify-center gap-2">
    <span className="self-start underline rounded-md text-md font-semibold text-[#0284C7] dark:text-[#F8FAFC]">
      Zero Math
    </span>
    <div className="rounded-md divide-y divide-[#E2E8F0] dark:divide-[#334155] border border-[#E2E8F0] dark:border-[#334155] shadow">
      <div className="flex items-center justify-between px-3 py-2.5 text-sm">
        <span className="text-[#475569] dark:text-[#94A3B8]">Total receivable</span>
        <span className="font-bold tabular-nums text-[#059669] dark:text-[#34D399]">+₹3,700</span>
      </div>
      <div className="flex items-center justify-between px-3 py-2.5 text-sm">
        <span className="text-[#475569] dark:text-[#94A3B8]">Total payable</span>
        <span className="font-bold tabular-nums text-[#E11D48] dark:text-[#FB7185]">-₹850</span>
      </div>
      <div className="flex items-center justify-between px-3 py-2.5 text-sm">
        <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">Net balance</span>
        <span className="text-base font-bold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">+₹2,850</span>
      </div>
    </div>
  </div>
);

const VaultVisual = () => (
  <div className="min-h-[11rem] flex flex-col justify-center gap-2">
    {['Gmail', 'Bank account'].map((site) => (
      <div
        key={site}
        className="flex items-center gap-3 px-3 py-2 rounded-md border border-[#E2E8F0] dark:border-[#334155] shadow"
      >
        <Lock className="w-4 h-4 shrink-0 text-[#0EA5E9] dark:text-[#38BDF8]" aria-hidden="true" />
        <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{site}</span>
        <span className="ml-auto text-sm tracking-widest text-[#475569] dark:text-[#94A3B8]">••••••••</span>
      </div>
    ))}
    <span className="self-start mt-1 px-2.5 py-1 rounded-md bg-[#E0F2FE] dark:bg-[#075985] text-xs font-semibold text-[#0284C7] dark:text-[#F8FAFC]">
      AES-256 encrypted
    </span>
  </div>
);

const LockVisual = () => (
  <div className="min-h-[11rem] flex flex-col justify-center items-center gap-4">
    <div className="flex gap-2">
      {OTP_DIGITS.map((d, i) => (
        <span
          key={i}
          className="w-11 h-12 flex items-center justify-center rounded-md text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-[#334155] shadow"
        >
          {d}
        </span>
      ))}
    </div>
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-[#475569] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#334155]">
      <Fingerprint className="w-4 h-4 text-[#0EA5E9] dark:text-[#38BDF8]" aria-hidden="true" />
      Fingerprint, face or PIN
    </span>
  </div>
);

const FEATURES = [
  {
    icon: Users,
    title: 'Contact-wise ledger',
    description:
      'Keep a separate balance for every person you transact with. See at a glance who owes you and whom you need to pay.',
    visual: <LedgerVisual />,
    className: 'md:col-span-2',
  },
  {
    icon: Scale,
    title: 'Instant net balance',
    description:
      'Automatically calculates total receivable and payable amounts person by person—no manual adding or calculator needed.',
    visual: <NetBalanceVisual />,
  },
  {
    icon: KeyRound,
    title: 'Encrypted password vault (Android)',
    description:
      'Save personal logins inside the Android app, encrypted with AES-256 before storage so sensitive details stay off plain notes.',
    visual: <VaultVisual />,
  },
  {
    icon: Fingerprint,
    title: 'OTP verification & device lock',
    description:
      'Accounts are verified via 4-digit email OTP, and the Android vault uses your phone’s native fingerprint, face, or PIN lock.',
    visual: <LockVisual />,
    className: 'md:col-span-2',
  },
];

export const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="scroll-mt-16 py-8 sm:py-12 bg-white dark:bg-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            What Khata includes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Practical tools for tracking personal balances across web and mobile, plus
            encrypted password storage on Android.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {FEATURES.map(({ icon: Icon, title, description, visual, className = '' }) => (
            <article
              key={title}
              className={`flex flex-col p-4 sm:p-5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] shadow-xl ${className}`}
            >
              {visual}
              <div className="px-1 pt-5 pb-1">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-[#E0F2FE] dark:bg-[#075985]">
                    <Icon className="w-5 h-5 text-[#0284C7] dark:text-[#F8FAFC]" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;