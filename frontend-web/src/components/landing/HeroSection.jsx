import { ArrowRight, Download } from 'lucide-react';

export const HeroSection = () => {

  const APK_URI = import.meta.env.VITE_APK_URI;

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen bg-sky-50 pt-34 md:pt-44 pb-16 dark:bg-slate-900"
    >
      {/* 1. Subtle Ledger Grid Background (edges par smoothly fade hota hai) */}
      <div
        className="pointer-events-none absolute inset-0
        bg-[linear-gradient(to_right,rgba(14,165,233,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,0.12)_1px,transparent_1px)]
        bg-[size:36px_36px]
        [mask-image:radial-gradient(ellipse_75%_65%_at_50%_38%,#000_50%,transparent_100%)]"
      />

      {/* 2. Soft Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[min(600px,100%)] -translate-x-1/2 rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/15" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-64 w-64 rounded-full bg-teal-300/25 blur-3xl dark:bg-teal-500/15" />

      {/* 3. Floating Glass Micro-Cards (Left & Right - sirf large screens par dikhenge) */}
      <div className="pointer-events-none absolute left-8 top-24 hidden -rotate-6 rounded-lg border border-white/70 bg-white/75 px-4 py-3 shadow-lg shadow-sky-900/5 backdrop-blur-md lg:block dark:border-slate-700/80 dark:bg-slate-800/75">
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Taking from • Dixit
        </p>
        <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">
          + ₹2,500
        </p>
      </div>

      <div className="pointer-events-none absolute right-10 top-32 hidden rotate-6 rounded-lg border border-white/70 bg-white/75 px-4 py-3 shadow-lg shadow-sky-900/5 backdrop-blur-md lg:block dark:border-slate-700/80 dark:bg-slate-800/75">
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Given to • Ritesh
        </p>
        <p className="text-base font-bold text-rose-500 dark:text-rose-400">
          - ₹800
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-24 left-20 hidden rotate-3 rounded-lg border border-white/70 bg-white/75 px-3.5 py-2 shadow-md shadow-sky-900/5 backdrop-blur-md xl:block dark:border-slate-700/80 dark:bg-slate-800/75">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <span className="h-2 w-2 rounded-full bg-teal-500" />
          AES-256 Vault Locked
        </p>
      </div>

      {/* 4. Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
          Know who owes you, and
          <br className="hidden sm:block" /> whom you owe.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Record the money you give and receive, person by person, with dated notes.
          Your khata is available on your Android phone for <span className='text-(--brand-primary) font-bold'>free</span>.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={APK_URI}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 hover:bg-sky-600"
          >
            Download APK <Download className='size-5' />
          </a>
        </div>
      </div>

      {/* 5. Bottom Smooth Fade Overlay (No Sharp Cut) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-white/60 to-white dark:via-slate-900/60 dark:to-slate-900" />
    </section>
  );
};

export default HeroSection;