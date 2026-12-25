import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { LandingNavbar } from './LandingNavbar';
import { LandingFooter } from './LandingFooter';
import { enableSmoothWheelScroll, smoothScrollToSection } from '../../utils/smoothScroll';
import { usePageMeta } from '../../utils/usePageMeta';

export const PublicLayout = ({ children, title, description }) => {
  const { pathname, hash } = useLocation();
  const prevPathRef = useRef(pathname);

  usePageMeta({ title, description });

  useEffect(() => {
    const cleanupWheel = enableSmoothWheelScroll();

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      requestAnimationFrame(() => smoothScrollToSection(href));
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      cleanupWheel();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  useEffect(() => {
    const pathChanged = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    if (hash) {
      const timer = setTimeout(() => {
        smoothScrollToSection(hash);
      }, 60);
      return () => clearTimeout(timer);
    }

    if (pathChanged) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F8FAFC] dark:bg-[#0F172A] text-[#0F172A] dark:text-[#F8FAFC]">
      <LandingNavbar />
      <main className="flex-1 min-w-0">{children}</main>
      <LandingFooter />
    </div>
  );
};

export default PublicLayout;
