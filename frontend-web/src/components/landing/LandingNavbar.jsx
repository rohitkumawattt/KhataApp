import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, MoveUpRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { smoothScrollToSection } from '../../utils/smoothScroll';

const SECTION_LINKS = [
  { hash: '#whykhata', label: 'Why Khata?' },
  { hash: '#features', label: 'Features' },
  { hash: '#benefits', label: 'Benefits' },
  // { hash: '#pricing', label: 'Pricing' },
  { hash: '#faq', label: 'FAQ' },
];

const PAGE_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact Us' },
];

export const LandingNavbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [Scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  // navbar scrolled animation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSectionClick = (hash) => (e) => {
    e.preventDefault();
    closeMenu();
    if (location.pathname === '/') {
      requestAnimationFrame(() => smoothScrollToSection(hash));
    } else {
      navigate(`/${hash}`);
    }
  };

  const handleLogoClick = () => {
    closeMenu();
    if (location.pathname === '/') smoothScrollToSection('top');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${Scrolled
        ? 'bg-white/95 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95'
        : ''
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={handleLogoClick}
          className="flex items-center gap-3 shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
          aria-label="Khata Home"
        >
          <img
            src="/logo.png"
            alt="Khata logo"
            width={32}
            height={32}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-8 h-8 rounded-lg object-cover"
          />
          <span className="font-bold text-xl tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Khata
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {SECTION_LINKS.map(({ hash, label }) => (
            <a
              key={hash}
              href={`/${hash}`}
              onClick={handleSectionClick(hash)}
              className="px-3 py-2 rounded-xl text-sm font-medium transition-colors text-(--text-primary) dark:text-(--text-primary) hover:text-(--brand-primary-hover) dark:hover:text-(--brand-primary-hover)"
            >
              {label}
            </a>
          ))}
          <span>|</span>
          {PAGE_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative px-3 py-2 text-sm font-medium transition-colors hover:text-(--brand-primary-hover) dark:hover:text-(--brand-primary-hover) flex gap-1 items-center ${isActive
                  ? 'text-(--text-primary) dark:text-(--text-primary) after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-(--brand-primary)'
                  : 'text-(--text-primary) dark:text-(--text-primary)'
                }`
              }
            >
              {label} <MoveUpRight size={16} />
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg text-[#0F172A] dark:text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-8 h-8 text-[#0F172A] dark:text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: floating card */}
      {mobileMenuOpen && (
        <div className="h-[80vh] lg:hidden absolute inset-x-0">
          <nav
            className="flex flex-col gap-1 p-3 bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xl"
            aria-label="Mobile Navigation"
          >
            {SECTION_LINKS.map(({ hash, label }) => (
              <a
                key={hash}
                href={`/${hash}`}
                onClick={handleSectionClick(hash)}
                className="px-3 py-3 rounded-xl text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9] text-(--text-primary) dark:text-(--text-primary) hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B]"
              >
                {label}
              </a>
            ))}
            {/* divider */}
            <div className="my-1.5 border-t border-[#E2E8F0] dark:border-[#334155]" />

            {PAGE_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `relative px-3 py-2 text-sm font-medium transition-colors hover:text-(--brand-primary-hover) dark:hover:text-(--brand-primary-hover) flex gap-1 items-center ${isActive
                    ? 'text-(--text-primary) dark:text-(--text-primary) after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-(--brand-primary)'
                    : 'text-(--text-primary) dark:text-(--text-primary)'
                  }`
                }
              >
                {label} <MoveUpRight size={12} />
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default LandingNavbar;