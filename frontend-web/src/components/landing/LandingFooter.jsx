import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { APP_INFO } from '../../data/siteData';

const PAGE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact Us' },
];

const LEGAL_LINKS = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
];

const FooterLink = ({ to, label }) => (
  <Link
    to={to}
    className="group inline-flex items-center gap-1 text-sm text-text-sub transition-colors hover:text-text-main"
  >
    <span>{label}</span>
    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-brand-primary" />
  </Link>
);

export const LandingFooter = () => {

  return (
    <footer className="relative w-full overflow-hidden border-t border-divider bg-background-app pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Row: Brand Left, Links Right */}
        <div className="flex flex-col justify-between gap-12 pb-8 md:flex-row">
          {/* Brand Block */}
          <div className="max-w-xs space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img src="/logo.png" alt="" className="h-9 w-9 rounded-xl" />
              <span className="text-xl font-bold tracking-tight text-text-main">
                {APP_INFO.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-text-sub">
              Simple, private ledger for everyday lending and borrowing—synced across web and Android.
            </p>
            <a
              href={`mailto:${APP_INFO.supportEmail}`}
              className="inline-block text-sm font-medium text-brand-primary hover:underline"
            >
              {APP_INFO.supportEmail}
            </a>
          </div>

          {/* Clean 3-Column Links */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 sm:gap-14">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-muted">
                Pages
              </h3>
              <ul className="space-y-3">
                {PAGE_LINKS.map((link) => (
                  <li key={link.to}>
                    <FooterLink {...link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-muted">
                Legal
              </h3>
              <ul className="space-y-3">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.to}>
                    <FooterLink {...link} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Subtle Brand Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center leading-none -mb-6 sm:-mb-10"
      >
        <span className="text-[22vw] font-black tracking-tighter text-text-main/[0.04] dark:text-white/[0.04] sm:text-[170px] lg:text-[210px]">
          KHATA
        </span>
      </div>
    </footer>
  );
};

export default LandingFooter;