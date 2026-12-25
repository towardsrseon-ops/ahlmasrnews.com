import { useEffect, useState } from 'react';
import { Flame, ChevronRight, ChevronLeft } from 'lucide-react';
import { BREAKING_NEWS } from '../data/article';

export function BreakingTicker() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % BREAKING_NEWS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + BREAKING_NEWS.length) % BREAKING_NEWS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % BREAKING_NEWS.length);
  };

  return (
    <section
      aria-label="أخبار عاجلة"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-[#141619] no-print"
    >
      <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-4 py-2 lg:px-6">
        <div className="flex shrink-0 items-center gap-1.5 bg-zinc-950 px-2.5 py-1 text-[11px] font-bold text-white dark:bg-[#ff9f31] dark:text-zinc-950 whitespace-nowrap">
          <Flame className="h-3.5 w-3.5 text-[#ff9f31] dark:text-zinc-950" />
          <span>أخبار عاجلة</span>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <p
            key={index}
            className="animate-ticker-enter truncate text-xs font-semibold text-zinc-800 dark:text-zinc-200 sm:text-[13px]"
          >
            {BREAKING_NEWS[index]}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="الخبر السابق"
            className="flex h-7 w-7 items-center justify-center border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#ff9f31] hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-[#ff9f31] cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="الخبر التالي"
            className="flex h-7 w-7 items-center justify-center border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#ff9f31] hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-[#ff9f31] cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
