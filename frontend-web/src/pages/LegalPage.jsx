import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PublicLayout } from '../components/landing/PublicLayout';
import { LEGAL_DOCUMENTS } from '../data/siteData';

export const LegalPage = ({ type = 'privacy' }) => {
  const docKey = type === 'terms' ? 'terms' : 'privacy';
  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <PublicLayout
      title={doc.title}
      description={doc.intro}
    >
      <section className="pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-3 pb-6 border-b border-[#E2E8F0] dark:border-[#334155]">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#0EA5E9] dark:hover:text-[#38BDF8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <h1 className="text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
              {doc.title}
            </h1>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{doc.updated}</p>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              {doc.intro}
            </p>
          </div>

          <div className="divide-y divide-[#E2E8F0] dark:divide-[#334155]">
            {doc.sections.map((section) => (
              <div key={section.heading} className="py-6 first:pt-0">
                <h2 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                  {section.heading}
                </h2>
                <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default LegalPage;
