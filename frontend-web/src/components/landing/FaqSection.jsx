import { useState } from 'react';
import { Plus } from 'lucide-react';
import { LANDING_FAQS } from '../../data/siteData';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="relative overflow-hidden py-8 sm:py-12 bg-white dark:bg-[#0F172A]">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-[min(600px,100%)] rounded-full bg-brand-primary/10 blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
            Common questions
          </h2>
        </div>

        {/* Floating Accordion Cards */}
        <div className="space-y-3.5">
          {LANDING_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-lg border transition-all duration-300 ${isOpen
                  ? 'border-brand-primary/50 shadow-lg shadow-sky-500/10'
                  : 'border-divider hover:border-brand-primary/30'
                  }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary rounded-lg"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`text-xs font-bold font-mono transition-colors ${isOpen ? 'text-brand-primary' : 'text-text-muted'
                        }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-text-main">
                      {item.question}
                    </span>
                  </div>

                  {/* Animated + to × Icon */}
                  <span
                    className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen
                      ? 'bg-brand-primary text-white dark:text-slate-950 rotate-45'
                      : 'text-text-sub'
                      }`}
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </button>

                {/* Smooth Height Animation */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pl-12 sm:pl-[62px] text-sm text-text-sub leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;