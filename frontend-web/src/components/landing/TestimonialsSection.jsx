import { Users, Store, Briefcase } from 'lucide-react';

const USE_CASES = [
  {
    icon: Users,
    audience: 'Friends & Roommates',
    summary: 'Split rent, groceries, and trip expenses without awkward guesswork.',
    detail:
      'Log every shared payment with a short note and check the exact net balance in seconds.',
    iconClass: 'bg-brand-light text-brand-primary',
  },
  {
    icon: Store,
    audience: 'Local Shopkeepers',
    summary: 'Replace paper udhar registers with searchable customer accounts.',
    detail:
      'Filter by You Will Get, You Will Give, or Settled, and call contacts directly from the Android app.',
    iconClass: 'bg-credit-bg text-credit',
  },
  {
    icon: Briefcase,
    audience: 'Freelancers & Personal Use',
    summary: 'Track client advances, small payables, and private logins together.',
    detail:
      'Separate work and personal entries into dedicated spaces and keep sensitive passwords locked in the AES-256 vault.',
    iconClass: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
  },
];

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-background-app">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-light text-brand-primary">
            Use Cases
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
            Built for everyday money tracking
          </h2>
          <p className="text-sm sm:text-base text-text-sub">
            Whether you are splitting bills with roommates or managing daily credit books, Khata keeps every record clear and separate.
          </p>
        </div>

        {/* 3-Column Use-Case Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {USE_CASES.map(({ icon: Icon, audience, summary, detail, iconClass }) => (
            <div
              key={audience}
              className="group p-6 sm:p-7 rounded-2xl bg-surface-card border border-divider transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg hover:shadow-sky-500/5 flex flex-col"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105 ${iconClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary mb-2">
                {audience}
              </span>
              <h3 className="text-lg font-bold text-text-main leading-snug mb-3">
                {summary}
              </h3>
              <p className="text-sm text-text-sub leading-relaxed mt-auto">
                {detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;