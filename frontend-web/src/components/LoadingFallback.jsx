import { BookOpen } from 'lucide-react';

export const LoadingFallback = () => {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-3">
      <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center">
        <BookOpen className="w-5 h-5 animate-pulse" />
      </div>
      <p className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
        Loading...
      </p>
    </div>
  );
};

export default LoadingFallback;
