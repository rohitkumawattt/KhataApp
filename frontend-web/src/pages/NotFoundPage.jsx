import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PublicLayout } from '../components/landing/PublicLayout';

export const NotFoundPage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Direct link se aaye user ke liye history nahi hoti, isliye home
  const goBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };

  return (
    <PublicLayout
      title="Page Not Found"
      description="The page you requested could not be found on Khata."
    >
      <section className="min-h-[80vh] flex items-center pt-28 pb-20">
        <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div
            role="img"
            aria-label="404"
            className="flex items-center justify-center gap-[0.06em] text-[7rem] sm:text-[12rem] leading-none font-black tracking-tighter text-[#0F172A] dark:text-[#F8FAFC] select-none"
          >
            <span aria-hidden="true">4</span>
            <span
              aria-hidden="true"
              className="w-[0.76em] h-[0.76em] shrink-0 rounded-full bg-brand-primary flex items-center justify-center ring-[0.05em] ring-inset ring-white/35"
            >
              <span className="text-[0.44em] font-bold text-white">₹</span>
            </span>
            <span aria-hidden="true">4</span>
          </div>

          <h1 className="mt-8 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            This page isn’t in your Khata
          </h1>
          <p className="mt-3 text-base text-[#475569] dark:text-[#94A3B8]">
            We couldn’t find{' '}
            <span className="break-all font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {pathname}
            </span>
            . Check the link, or head back home.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
            <Link
              to="/"
              className="w-full sm:w-auto px-7 py-3 rounded-lg bg-brand-primary hover:bg-brand-primary-light text-white text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2"
            >
              Back to home
            </Link>
            <button
              type="button"
              onClick={goBack}
              className="px-7 py-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] border border-brand-primary"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go back</span>
            </button>
          </div>

          <p className="mt-12 text-sm text-[#475569] dark:text-[#94A3B8]">
            Still stuck?{' '}
            <Link to="/contact" className="font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline">
              Contact support
            </Link>
          </p>
        </div>
      </section>
    </PublicLayout>
  );
};

export default NotFoundPage;