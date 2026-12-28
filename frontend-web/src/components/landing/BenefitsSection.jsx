import { Link } from 'react-router-dom';
import { Check, ArrowRight, Download } from 'lucide-react';
import { LANDING_BENEFITS } from '../../data/siteData';

const STEPS = [
  {
    step: '01',
    title: 'Create your account',
    description:
      'Download the Android app, register with your email, and verify your 4-digit OTP.',
  },
  {
    step: '02',
    title: 'Add a person',
    description:
      'Save a contact with their name and optional phone number or note.',
  },
  {
    step: '03',
    title: 'Record & settle entries',
    description:
      'Log money given or received with a date and note, then mark entries settled once paid.',
  },
];

const APK_URI = import.meta.env.VITE_APK_URI;

export const BenefitsSection = () => {
  return (
    <section
      id="benefits"
      className="py-8 sm:py-12 bg-white dark:bg-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
            Built for daily clarity and privacy
          </h2>
          <p className="text-sm sm:text-base text-text-sub">
            Every entry stays tied to a person, date, and net balance — without
            spreadsheets or manual totals.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Benefits List */}
          <div className="lg:col-span-7 space-y-6">
            <ul className="divide-y divide-divider border-y border-divider">
              {LANDING_BENEFITS.map((benefit) => (
                <li key={benefit.title} className="py-4 flex items-start gap-3.5">
                  <span className="mt-0.5 w-6 h-6 rounded-lg bg-credit-bg text-credit flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-text-main">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-text-sub mt-0.5 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              to="/privacy-policy"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-hover transition-colors"
            >
              <span>Read how your data is protected</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: Connected 3-Step Timeline Card */}
          <div className="lg:col-span-5 relative p-7 sm:p-8 rounded-lg border border-(--brand-primary-light) shadow-xl shadow-sky-500/10 overflow-hidden">
            {/* Subtle top-right glow */}
            <h2
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-0 text-center font-black leading-none tracking-tighter text-text-main/[0.06] dark:text-white/[0.06] text-[28vw] sm:text-[135px] md:text-[155px] lg:text-[120px] xl:text-[135px]"
            >
              KHATA
            </h2>
            <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-primary/15 blur-3xl" />

            <div className="relative z-10 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-text-main mt-1">
                  Start in 3 steps
                </h3>
                <p className="text-sm text-text-sub mt-1">
                  Set up your personal ledger on Android in under a minute.
                </p>
              </div>

              {/* Vertical Timeline Stepper */}
              <ol className="relative space-y-6">
                {/* Connecting line behind step badges */}
                <div
                  aria-hidden="true"
                  className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-primary via-brand-primary/40 to-divider"
                />

                {STEPS.map((item) => (
                  <li key={item.step} className="relative flex items-start gap-4">
                    <span className="relative z-10 w-9 h-9 rounded-lg bg-brand-primary text-white dark:text-slate-950 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums shadow-md shadow-sky-500/25 ring-4 ring-background-app">
                      {item.step}
                    </span>
                    <div className="pt-0.5">
                      <h4 className="text-sm sm:text-base font-bold text-text-main">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-text-sub mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Action Button */}
              <div className="pt-2 border-t border-divider">
                <a
                  href={APK_URI}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary hover:bg-brand-hover text-white dark:text-slate-950 text-sm font-semibold py-3 transition-all hover:-translate-y-0.5 shadow-md shadow-sky-500/20"
                >
                  <Download className="w-4 h-4" />
                  Download Android APK
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;