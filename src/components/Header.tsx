import { useState, useRef, useEffect } from 'react';
import {
  Search,
  Moon,
  Sun,
  Menu,
  X,
  Share2,
  Globe,
  MessageCircle,
  Rss,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_CATEGORIES, TOC_ITEMS } from '../data/article';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  readingProgress: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectSection: (id: string) => void;
  onShareAction: (label: string) => void;
}

export function Header({
  isDark,
  onToggleTheme,
  readingProgress,
  searchQuery,
  onSearchChange,
  onSelectSection,
  onShareAction,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [activeNavId, setActiveNavId] = useState('thought');
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchingSections = normalizedQuery
    ? TOC_ITEMS.filter((item) =>
        item.label.toLowerCase().includes(normalizedQuery),
      )
    : [];

  const handleNavClick = (id: string, target: string) => {
    setActiveNavId(id);
    setMobileMenuOpen(false);
    if (target.startsWith('#')) {
      const targetId = target.slice(1);
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      onSelectSection(targetId);
    }
  };

  return (
    <>
      {/* Top Masthead (scrolls away cleanly like Foxiz header-4 .logo-sec) */}
      <div className="hidden lg:block border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#0e0e0e] no-print">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9f31]"
            aria-label="دار الإمارات - الصفحة الرئيسية"
          >
            <BrandLogo />
          </a>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
              <button
                type="button"
                onClick={() => onShareAction('الموقع الرسمي')}
                aria-label="الموقع الرسمي"
                className="p-1.5 transition-colors hover:text-[#ff9f31] cursor-pointer"
              >
                <Globe className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onShareAction('واتساب')}
                aria-label="مشاركة عبر واتساب"
                className="p-1.5 transition-colors hover:text-[#ff9f31] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onShareAction('نسخ الرابط')}
                aria-label="مشاركة المقال"
                className="p-1.5 transition-colors hover:text-[#ff9f31] cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onShareAction('خلاصة RSS')}
                aria-label="خلاصة الأخبار"
                className="p-1.5 transition-colors hover:text-[#ff9f31] cursor-pointer"
              >
                <Rss className="h-4 w-4" />
              </button>
            </div>

            <div className="h-5 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

            <div ref={searchBoxRef} className="relative w-72">
              <div className="flex items-center border border-zinc-200 bg-zinc-50 px-3 py-2 transition-colors focus-within:border-[#ff9f31] focus-within:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:bg-zinc-950">
                <Search className="ml-2 h-4 w-4 shrink-0 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="البحث في محاور المقال ..."
                  aria-label="البحث في محاور المقال"
                  className="w-full bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="مسح البحث"
                    className="mr-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {searchFocused && normalizedQuery.length > 0 && (
                <div className="absolute right-0 left-0 top-full z-50 mt-1 border border-zinc-200 bg-white py-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
                  {matchingSections.length > 0 ? (
                    <ul className="divide-y divide-zinc-100 dark:divide-zinc-900">
                      {matchingSections.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSection(item.id);
                              setSearchFocused(false);
                              onSearchChange('');
                            }}
                            className="flex w-full items-center justify-between px-4 py-2 text-right text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 hover:text-[#ff9f31] dark:text-zinc-200 dark:hover:bg-zinc-900 cursor-pointer"
                          >
                            <span className="truncate">{item.label}</span>
                            <span className="mr-2 shrink-0 text-[11px] text-zinc-400">
                              انتقال
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-4 py-3 text-xs text-zinc-500 dark:text-zinc-400">
                      لا توجد محاور مطابقة لـ «{searchQuery}»
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Compact Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-[#191c20]/95 no-print">
        <div className="mx-auto flex h-12 max-w-[1280px] items-center justify-between gap-4 px-4 lg:h-11 lg:px-6">
          {/* Mobile menu trigger + compact logo */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="فتح القائمة"
              className="flex h-10 w-10 items-center justify-center text-zinc-900 dark:text-zinc-100 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="دار الإمارات"
            >
              <BrandLogo compact />
            </a>
          </div>

          {/* Desktop Navigation Categories */}
          <nav
            aria-label="التصنيفات الرئيسية"
            className="hidden lg:flex lg:items-center lg:gap-1"
          >
            {NAV_CATEGORIES.map((cat) => {
              const isActive = activeNavId === cat.id;
              return (
                <a
                  key={cat.id}
                  href={cat.target}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(cat.id, cat.target);
                  }}
                  className={`relative px-3 py-3 text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#d97706] dark:text-[#ff9f31]'
                      : 'text-zinc-800 hover:text-[#d97706] dark:text-zinc-200 dark:hover:text-[#ff9f31]'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 left-3 bottom-0 h-[2px] bg-[#ff9f31]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Mobile search toggle + Dark mode toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="البحث"
              className="flex h-9 w-9 items-center justify-center text-zinc-700 hover:text-[#ff9f31] dark:text-zinc-200 lg:hidden cursor-pointer"
            >
              {mobileSearchOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
              title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="flex h-8 items-center gap-2 border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-800 transition-colors hover:border-[#ff9f31] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#ff9f31]" />
                  <span className="hidden sm:inline">نهاري</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-zinc-700" />
                  <span className="hidden sm:inline">ليلي</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile inline search bar */}
        {mobileSearchOpen && (
          <div className="border-t border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-[#191c20] lg:hidden">
            <div className="flex items-center border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900">
              <Search className="ml-2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="البحث في محاور المقال ..."
                className="w-full bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
              />
            </div>
            {normalizedQuery.length > 0 && (
              <div className="mt-2 max-h-48 overflow-y-auto border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
                {matchingSections.length > 0 ? (
                  matchingSections.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectSection(item.id);
                        setMobileSearchOpen(false);
                        onSearchChange('');
                      }}
                      className="block w-full border-b border-zinc-100 px-3 py-2 text-right text-xs text-zinc-800 last:border-0 hover:text-[#ff9f31] dark:border-zinc-900 dark:text-zinc-200"
                    >
                      {item.label}
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-2 text-xs text-zinc-500">لا توجد نتائج مطابقة.</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Thin reading progress bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent"
        >
          <div
            className="h-full bg-[#ff9f31] transition-transform duration-150 ease-out origin-right"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, readingProgress / 100))})` }}
          />
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden no-print" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative flex h-full w-72 max-w-[85vw] flex-col bg-white p-5 shadow-xl dark:bg-[#141619]">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="إغلاق القائمة"
                className="flex h-9 w-9 items-center justify-center text-zinc-600 dark:text-zinc-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-4 flex-1 overflow-y-auto">
              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {NAV_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <a
                      href={cat.target}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(cat.id, cat.target);
                      }}
                      className={`block py-3 text-sm font-bold transition-colors ${
                        activeNavId === cat.id
                          ? 'text-[#d97706] dark:text-[#ff9f31]'
                          : 'text-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      {cat.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              © 2026 صحيفة دار الإمارات
            </div>
          </div>
        </div>
      )}
    </>
  );
}
