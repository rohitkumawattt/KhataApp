import { Link } from 'react-router-dom';
import { Check, ArrowRight, Download } from 'lucide-react';
import { LANDING_OFFER, LATEST_RELEASE } from '../../data/siteData';
import { useAuth } from '../../context/AuthContext';

export const PricingSection = () => {
  const { isAuthenticated } = useAuth();
  const hasApkUrl = Boolean(LATEST_RELEASE.apkUrl);

  return (
    <section
      id="pricing"
      className="py-14 sm:py-20 bg-white dark:bg-[#1E293B]/40 border-y border-[#E2E8F0] dark:border-[#334155]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] overflow-hidden grid md:grid-cols-12">
          {/* Left: Offer Summary */}
          <div className="md:col-span-5 p-6 sm:p-8 bg-[#F8FAFC] dark:bg-[#0F172A] border-b md:border-b-0 md:border-r border-[#E2E8F0] dark:border-[#334155] flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
                {LANDING_OFFER.planName}
              </h2>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] tabular-nums">
                  {LANDING_OFFER.price}
                </span>
                <span className="text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
                  {LANDING_OFFER.priceLabel}
                </span>
              </div>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                No subscription fees or paid tiers. Create your account and use both the
                web ledger and Android app for free.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5">
              <Link
                to={isAuthenticated ? '/app/dashboard' : '/register'}
                className="px-5 py-3 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>{isAuthenticated ? 'Open Dashboard' : 'Create Free Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {hasApkUrl ? (
                <a
                  href={LATEST_RELEASE.apkUrl}
                  download="Khata.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] text-[#0F172A] dark:text-[#F8FAFC] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4 text-[#0EA5E9] dark:text-[#38BDF8]" />
                  <span>Download Android APK ({LATEST_RELEASE.tag})</span>
                </a>
              ) : (
                <Link
                  to="/download"
                  className="px-5 py-3 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#1E293B] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] text-[#0F172A] dark:text-[#F8FAFC] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4 text-[#0EA5E9] dark:text-[#38BDF8]" />
                  <span>Android Releases ({LATEST_RELEASE.tag})</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right: Included Features */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
              Included with every account
            </h3>
            <ul className="space-y-3">
              {LANDING_OFFER.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  <Check className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
