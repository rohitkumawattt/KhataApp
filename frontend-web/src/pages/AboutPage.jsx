import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, ShieldCheck, Mail } from 'lucide-react';
import { PublicLayout } from '../components/landing/PublicLayout';
import { APP_INFO } from '../data/siteData';

// const STACK = ['React Native', 'Node.js', 'Express', 'MongoDB', 'AES-256'];

export const AboutPage = () => {
  return (
    <PublicLayout
      title="About"
      description="Learn why Khata was built and who develops the Android ledger and vault app."
    >
      <section className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden bg-background-app">
        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-72 rounded-full bg-brand-primary/10 blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Centered Header */}
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-text-main tracking-tight">
              Why Khata exists
            </h1>
            <p className="text-sm sm:text-base text-text-sub leading-relaxed">
              Most informal lending and borrowing still happens in paper diaries or
              scattered chat messages. When you check back weeks later, dates are
              missing and calculating who owes whom takes manual effort. Khata gives
              you a clean ledger to record every transaction by person and settle
              entries once paid.
            </p>
          </div>

          {/* 2-Column Pillars Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative p-6 sm:p-7 rounded-lg border border-divider hover:border-brand-primary/40 transition-colors space-y-4 shadow-lg">
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-text-main flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-brand-primary" />
                  Built for Android simplicity
                </h2>
                <p className="text-sm text-text-sub leading-relaxed">
                  Add people once and record entries directly from your Android phone.
                  Active net balances update automatically, and settled entries stay
                  cleanly separated in your history.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-lg border border-divider hover:border-brand-primary/40 transition-colors space-y-4 shadow-lg">
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-text-main flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-credit" />
                  Built-in AES-256 Password Vault
                </h2>
                <p className="text-sm text-text-sub leading-relaxed">
                  Inside the Android app, Khata also includes a private Password Vault
                  encrypted with AES-256 and gated behind your phone&apos;s fingerprint,
                  face unlock, or PIN so sensitive logins never stay in plain notes.
                </p>
              </div>
            </div>
          </div>

          {/* Developer Card */}
          <div className="relative p-6 sm:p-8 rounded-lg border border-brand-primary/30 shadow-lg shadow-[#0EA5E9]/10 overflow-hidden">
            <div className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-brand-primary/10 blur-3xl" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-md bg-brand-primary text-white dark:text-slate-950 font-bold text-base flex items-center justify-center shrink-0">
                  RK
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      Creator &amp; Maintainer
                    </p>
                    <h2 className="text-xl font-bold text-text-main">
                      Rohit Kumawat
                    </h2>
                  </div>
                  <p className="text-sm text-text-sub max-w-lg leading-relaxed">
                    Designed, built, and maintained with a focus on fast mobile UX,
                    clean architecture, and reliable data privacy.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 md:self-center">
                {/* <a
                  href={APP_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-md border border-divider bg-background-app hover:border-brand-primary text-sm font-semibold text-text-main inline-flex items-center gap-2 transition-colors"
                >
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 fill-current shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  <span>GitHub</span>
                </a> */}
                <Link
                  to="/contact"
                  className="px-4 py-2.5 rounded-md bg-brand-primary hover:bg-brand-hover text-white dark:text-slate-950 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default AboutPage;