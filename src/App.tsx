import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  Bookmark,
  Clock,
  Expand,
  Printer,
  Share2,
  User,
} from 'lucide-react';
import {
  ARTICLE_IMAGE,
  ARTICLE_META,
  ARTICLE_SECTIONS_AFTER_CHAPTERS,
  ARTICLE_SECTIONS_BEFORE_CHAPTERS,
  AUTHOR_CARD_FIELDS,
  BOOK_CHAPTERS,
  CHAPTERS_INTRO,
  CHAPTERS_OUTRO,
  CLOSING_SECTION,
  INTRO_PARAGRAPHS,
  RELATED_ARTICLES,
  TOC_ITEMS,
} from './data/article';
import { Header } from './components/Header';
import { BreakingTicker } from './components/BreakingTicker';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { ImageLightbox } from './components/ImageLightbox';

type FontStep = 'normal' | 'medium' | 'large';

const FONT_STEP_CLASSES: Record<FontStep, string> = {
  normal: 'text-[16.5px] leading-[1.95]',
  medium: 'text-[18.5px] leading-[2]',
  large: 'text-[20.5px] leading-[2.05]',
};

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('RubyDarkMode') === 'dark';
    } catch {
      return false;
    }
  });

  const [fontStep, setFontStep] = useState<FontStep>(() => {
    try {
      const saved = sessionStorage.getItem('rubyResizerStep');
      if (saved === 'medium' || saved === 'large') return saved;
      return 'normal';
    } catch {
      return 'normal';
    }
  });

  const [bookmarked, setBookmarked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('daruae_bookmark_sajjad') === '1';
    } catch {
      return false;
    }
  });

  const [readingProgress, setReadingProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('contemporary-thought');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [highlightedChapter, setHighlightedChapter] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('RubyDarkMode', isDark ? 'dark' : 'default');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Persist font size step
  useEffect(() => {
    try {
      sessionStorage.setItem('rubyResizerStep', fontStep);
    } catch {
      // ignore storage errors
    }
  }, [fontStep]);

  // Track reading progress & back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setReadingProgress(Math.min(100, Math.max(0, progress)));
      setShowBackTop(scrollTop > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ScrollSpy for TOC
  useEffect(() => {
    const sectionIds = TOC_ITEMS.map((i) => i.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-90px 0px -65% 0px',
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -64;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      setActiveSectionId(id);
    }
  }, []);

  const handleToggleBookmark = () => {
    setBookmarked((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('daruae_bookmark_sajjad', next ? '1' : '0');
      } catch {
        // ignore
      }
      showToast(next ? 'تم حفظ المقال في قائمة القراءة' : 'تمت إزالة المقال من المحفوظات');
      return next;
    });
  };

  const handleCopyShare = async (label?: string) => {
    const url = window.location.href;
    if (label && label !== 'نسخ الرابط' && label !== 'مشاركة المقال') {
      if (label === 'واتساب') {
        try {
          await navigator.clipboard.writeText(`${ARTICLE_META.title}\n${url}`);
          showToast('تم نسخ عنوان ورابط المقال للمشاركة عبر واتساب');
        } catch {
          showToast('تم تجهيز مشاركة المقال عبر واتساب');
        }
        return;
      }
      showToast(`صحيفة دار الإمارات — ${label}`);
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      showToast('تم نسخ رابط المقال بنجاح');
    } catch {
      showToast('تم تحديد المقال للمشاركة');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const proseClass = FONT_STEP_CLASSES[fontStep];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return new Set<string>();
    return new Set(
      BOOK_CHAPTERS.filter((c) =>
        c.title.toLowerCase().includes(normalizedQuery),
      ).map((c) => c.number),
    );
  }, [normalizedQuery]);

  return (
    <div id="top" className="min-h-screen bg-white text-zinc-950 transition-colors duration-200 dark:bg-[#0e0e0e] dark:text-zinc-100">
      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        readingProgress={readingProgress}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectSection={handleSelectSection}
        onShareAction={handleCopyShare}
      />

      <BreakingTicker />

      <main className="mx-auto max-w-[1280px] px-4 py-8 lg:px-6 lg:py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="مسار التنقل"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 no-print"
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="transition-colors hover:text-[#d97706] dark:hover:text-[#ff9f31] cursor-pointer"
          >
            الصفحة الرئيسية
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => handleSelectSection('contemporary-thought')}
            className="transition-colors hover:text-[#d97706] dark:hover:text-[#ff9f31] cursor-pointer"
          >
            {ARTICLE_META.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800 dark:text-zinc-200">
            {ARTICLE_META.subCategory}
          </span>
        </nav>

        {/* Main 2-Column Editorial Layout (mirrors daruae.news content + sticky sidebar) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Main Article Column */}
          <article className="lg:col-span-8">
            {/* Article Header */}
            <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide text-[#c26a08] dark:text-[#ff9f31]">
                <span>{ARTICLE_META.category}</span>
                <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                  ·
                </span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  {ARTICLE_META.subCategory}
                </span>
              </div>

              <h1
                className="mt-3 text-[26px] font-extrabold leading-[1.35] tracking-tight text-zinc-950 sm:text-[34px] lg:text-[38px] dark:text-zinc-50"
                style={{ textWrap: 'balance' }}
              >
                {ARTICLE_META.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-[1.8] text-zinc-600 sm:text-[17px] dark:text-zinc-300">
                {ARTICLE_META.deck}
              </p>

              {/* Meta & Reading Tools Bar */}
              <div className="mt-6 flex flex-col gap-4 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800/80">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 font-bold text-zinc-900 dark:text-zinc-100">
                    <User className="h-3.5 w-3.5 text-[#ff9f31]" />
                    <span>{ARTICLE_META.byline}</span>
                    <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                      ·
                    </span>
                    <span className="font-medium text-zinc-500 dark:text-zinc-400">
                      {ARTICLE_META.desk}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-zinc-400" />
                    <time dateTime="2026-12-25T10:00:00+04:00">
                      {ARTICLE_META.publishedDate} — {ARTICLE_META.publishedTime}
                    </time>
                  </span>

                  <span aria-hidden="true" className="hidden sm:inline text-zinc-300 dark:text-zinc-700">
                    ·
                  </span>
                  <span>{ARTICLE_META.readTime}</span>
                </div>

                {/* Action Tools */}
                <div className="flex flex-wrap items-center gap-2 no-print">
                  <div
                    role="group"
                    aria-label="حجم خط القراءة"
                    className="inline-flex items-center border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900"
                  >
                    {(
                      [
                        { id: 'normal', label: 'أ' },
                        { id: 'medium', label: 'أ+' },
                        { id: 'large', label: 'أ++' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFontStep(opt.id)}
                        aria-pressed={fontStep === opt.id}
                        title="تغيير حجم الخط"
                        className={`px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          fontStep === opt.id
                            ? 'bg-zinc-950 text-white dark:bg-[#ff9f31] dark:text-zinc-950'
                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    aria-label={bookmarked ? 'إزالة من المحفوظات' : 'حفظ المقال'}
                    className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      bookmarked
                        ? 'border-[#ff9f31] bg-[#ff9f31]/10 text-[#b45309] dark:text-[#ff9f31]'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-[#ff9f31] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                    <span>{bookmarked ? 'محفوظ' : 'حفظ'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyShare('نسخ الرابط')}
                    aria-label="نسخ رابط المقال"
                    className="inline-flex items-center gap-1.5 border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-zinc-700 transition-colors hover:border-[#ff9f31] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 cursor-pointer whitespace-nowrap"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>مشاركة</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    aria-label="طباعة المقال"
                    className="inline-flex items-center justify-center border border-zinc-200 bg-white p-1.5 text-zinc-700 transition-colors hover:border-[#ff9f31] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 cursor-pointer"
                    title="طباعة المقال"
                  >
                    <Printer className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </header>

            {/* Featured Editorial Portrait Showcase (crafted specifically for the vertical 1242x2208 photo) */}
            <figure className="my-7 border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-[#141619]">
              <div className="grid grid-cols-1 items-stretch md:grid-cols-[minmax(270px,340px)_1fr]">
                {/* Full portrait column */}
                <button
                  type="button"
                  onClick={() => !imageError && setLightboxOpen(true)}
                  aria-label="عرض صورة سجاد حسن شمير الغياض بالحجم الكامل"
                  className="group relative aspect-[3/4] w-full overflow-hidden bg-zinc-900 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9f31]"
                >
                  {!imageError ? (
                    <img
                      src={ARTICLE_IMAGE}
                      alt={ARTICLE_META.imageCaption}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-[50%_72%] transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 p-6 text-center text-zinc-300">
                      <User className="h-12 w-12 text-[#ff9f31]" />
                      <span className="mt-3 text-sm font-bold">
                        سجاد حسن شمير الغياض
                      </span>
                    </div>
                  )}

                  {!imageError && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition-colors group-hover:bg-[#ff9f31] group-hover:text-zinc-950 no-print">
                      <Expand className="h-3 w-3" />
                      <span>تكبير الصورة</span>
                    </span>
                  )}
                </button>

                {/* Editorial Lead Highlights Panel next to portrait */}
                <div className="flex flex-col justify-between p-6 lg:p-7">
                  <div>
                    <p className="text-[11px] font-bold tracking-wide text-[#c26a08] dark:text-[#ff9f31]">
                      ملف فكري خاص
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-bold leading-snug text-zinc-950 dark:text-zinc-50">
                      «الإنسان في زمن التحولات»
                    </h2>
                    <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400" dir="ltr">
                      The Human Being in an Era of Transformations
                    </p>

                    <p className="mt-4 text-sm leading-[1.85] text-zinc-700 dark:text-zinc-300">
                      مشروع كتاب فكري مقترح للكاتب{' '}
                      <strong className="font-bold text-zinc-950 dark:text-zinc-50">
                        سجاد حسن شمير الغياض
                      </strong>{' '}
                      يتناول في خمسة عشر فصلًا جدلية الهوية والانفتاح، وأثر
                      التكنولوجيا في العلاقات الإنسانية، ودور المعرفة والثقافة
                      في تمكين الأجيال الجديدة وبناء مستقبل أكثر وعيًا وإنسانية.
                    </p>
                  </div>

                  <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-zinc-200 pt-4 text-xs dark:border-zinc-800">
                    <div>
                      <dt className="text-zinc-500 dark:text-zinc-400">تاريخ الميلاد</dt>
                      <dd className="mt-0.5 font-bold tabular-nums text-zinc-950 dark:text-zinc-100">
                        24 سبتمبر 1997
                      </dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500 dark:text-zinc-400">عدد الفصول</dt>
                      <dd className="mt-0.5 font-bold tabular-nums text-zinc-950 dark:text-zinc-100">
                        15 فصلًا
                      </dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500 dark:text-zinc-400">المجال</dt>
                      <dd className="mt-0.5 font-bold text-zinc-950 dark:text-zinc-100">
                        الكتابة والأدب والفكر
                      </dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500 dark:text-zinc-400">لغة الكتاب</dt>
                      <dd className="mt-0.5 font-bold text-zinc-950 dark:text-zinc-100">
                        العربية
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
              <figcaption className="border-t border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-[#0e0e0e] dark:text-zinc-400">
                {ARTICLE_META.imageCaption}
              </figcaption>
            </figure>

            {/* Full Verbatim Article Body */}
            <div className={`reading-prose max-w-[72ch] text-zinc-800 dark:text-zinc-200 ${proseClass}`}>
              {/* Intro Paragraphs */}
              <div className="space-y-5">
                {INTRO_PARAGRAPHS.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'font-medium text-zinc-950 dark:text-zinc-100'
                        : undefined
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Sections Before 15 Chapters */}
              {ARTICLE_SECTIONS_BEFORE_CHAPTERS.map((section) => (
                <section key={section.id} id={section.id} className="mt-11 scroll-mt-16">
                  <h2 className="heading-rule mb-5 text-[21px] font-extrabold leading-snug text-zinc-950 sm:text-[24px] dark:text-zinc-50">
                    {section.heading}
                  </h2>
                  <div className="space-y-5">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {section.pullQuote && (
                    <blockquote className="my-8 border-y border-zinc-200 py-6 text-center font-serif text-[21px] leading-[1.7] text-zinc-950 sm:text-[24px] dark:border-zinc-800 dark:text-zinc-100">
                      {section.pullQuote}
                    </blockquote>
                  )}
                </section>
              ))}

              {/* 15 Chapters Section */}
              <section id="book-chapters" className="mt-12 scroll-mt-16">
                <h2 className="heading-rule mb-5 text-[21px] font-extrabold leading-snug text-zinc-950 sm:text-[24px] dark:text-zinc-50">
                  فصول كتاب «الإنسان في زمن التحولات»
                </h2>
                <p className="mb-6">{CHAPTERS_INTRO}</p>

                <div className="border-t border-zinc-200 dark:border-zinc-800">
                  <ol className="grid grid-cols-1 sm:grid-cols-2">
                    {BOOK_CHAPTERS.map((chapter) => {
                      const isMatch = filteredChapters.has(chapter.number);
                      const isSelected = highlightedChapter === chapter.number;
                      return (
                        <li
                          key={chapter.number}
                          className={`border-b border-zinc-200 transition-colors sm:odd:border-l dark:border-zinc-800 ${
                            isSelected || isMatch
                              ? 'bg-[#ff9f31]/10'
                              : 'hover:bg-zinc-50 dark:hover:bg-[#141619]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setHighlightedChapter((prev) =>
                                prev === chapter.number ? null : chapter.number,
                              )
                            }
                            className="flex w-full items-baseline gap-3.5 px-4 py-3.5 text-right cursor-pointer"
                          >
                            <span className="shrink-0 text-sm font-extrabold tabular-nums text-[#c26a08] dark:text-[#ff9f31]">
                              {chapter.number}
                            </span>
                            <span className="text-[15.5px] font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                              {chapter.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <p className="mt-6">{CHAPTERS_OUTRO}</p>
              </section>

              {/* Sections After Chapters */}
              {ARTICLE_SECTIONS_AFTER_CHAPTERS.map((section) => (
                <section key={section.id} id={section.id} className="mt-11 scroll-mt-16">
                  <h2 className="heading-rule mb-5 text-[21px] font-extrabold leading-snug text-zinc-950 sm:text-[24px] dark:text-zinc-50">
                    {section.heading}
                  </h2>
                  <div className="space-y-5">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}

              {/* Author Identity Card (definition list, hairline dividers) */}
              <section id="author-card" className="mt-12 scroll-mt-16">
                <h2 className="heading-rule mb-5 text-[21px] font-extrabold leading-snug text-zinc-950 sm:text-[24px] dark:text-zinc-50">
                  البطاقة التعريفية للكاتب سجاد حسن شمير الغياض
                </h2>

                <div className="border border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-[#141619]">
                  <dl className="divide-y divide-zinc-200 text-[15px] dark:divide-zinc-800">
                    {AUTHOR_CARD_FIELDS.map((field) => (
                      <div
                        key={field.label}
                        className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[210px_1fr] sm:items-baseline sm:gap-4"
                      >
                        <dt className="text-[13.5px] font-bold text-zinc-600 dark:text-zinc-400">
                          {field.label}
                        </dt>
                        <dd
                          dir={field.dir || 'rtl'}
                          className={`font-semibold text-zinc-950 dark:text-zinc-100 ${
                            field.dir === 'ltr' ? 'sm:text-right' : ''
                          }`}
                        >
                          {field.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>

              {/* Closing Section */}
              <section id={CLOSING_SECTION.id} className="mt-12 scroll-mt-16">
                <h2 className="heading-rule mb-5 text-[21px] font-extrabold leading-snug text-zinc-950 sm:text-[24px] dark:text-zinc-50">
                  {CLOSING_SECTION.heading}
                </h2>
                <div className="space-y-5">
                  {CLOSING_SECTION.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === CLOSING_SECTION.paragraphs.length - 1
                          ? 'font-bold text-zinc-950 dark:text-zinc-50'
                          : undefined
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            </div>

            {/* Quiet Unboxed Tags Row */}
            <div className="mt-10 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-bold text-zinc-900 dark:text-zinc-100">
                  الوسوم:
                </span>
                {ARTICLE_META.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-3">
                    <span className="hover:text-[#d97706] dark:hover:text-[#ff9f31] transition-colors">
                      {tag}
                    </span>
                    {idx < ARTICLE_META.tags.length - 1 && (
                      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Article Share / Action Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200 bg-zinc-50 px-5 py-4 dark:border-zinc-800 dark:bg-[#141619] no-print">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                هل أعجبك المقال؟ شاركه مع المهتمين بالفكر والثقافة
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 transition-colors hover:border-[#ff9f31] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 cursor-pointer"
                >
                  <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current text-[#ff9f31]' : ''}`} />
                  <span>{bookmarked ? 'تم الحفظ' : 'حفظ للقراءة'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyShare('نسخ الرابط')}
                  className="inline-flex items-center gap-1.5 border border-zinc-950 bg-zinc-950 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:border-[#ff9f31] hover:bg-[#ff9f31] hover:text-zinc-950 dark:border-[#ff9f31] dark:bg-[#ff9f31] dark:text-zinc-950 cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>نسخ الرابط</span>
                </button>
              </div>
            </div>
          </article>

          {/* Sticky Editorial Sidebar */}
          <div className="lg:col-span-4">
            <Sidebar
              activeSectionId={activeSectionId}
              onSelectSection={handleSelectSection}
              onOpenLightbox={() => setLightboxOpen(true)}
              onShareAction={handleCopyShare}
            />
          </div>
        </div>

        {/* Related Articles Section (clean typographic cards, zero broken external images) */}
        <section
          id="related-section"
          className="mt-14 border-t border-zinc-200 pt-8 dark:border-zinc-800 no-print"
        >
          <div className="heading-rule mb-6 flex items-baseline justify-between">
            <h2 className="text-lg font-extrabold text-zinc-950 dark:text-zinc-50">
              اقرأ أيضًا
            </h2>
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              مختارات دار الإمارات
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {RELATED_ARTICLES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-zinc-200 bg-white p-5 transition-colors hover:border-[#ff9f31] dark:border-zinc-800 dark:bg-[#141619]"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#c26a08] dark:text-[#ff9f31]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold leading-snug text-zinc-950 dark:text-zinc-100">
                    <button
                      type="button"
                      onClick={() => handleCopyShare(`قراءة: ${item.title}`)}
                      className="text-right transition-colors hover:text-[#d97706] dark:hover:text-[#ff9f31] cursor-pointer"
                    >
                      {item.title}
                    </button>
                  </h3>
                  {item.summary && (
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.summary}
                    </p>
                  )}
                </div>
                <div className="mt-4 flex items-center gap-1.5 border-t border-zinc-100 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <Clock className="h-3 w-3" />
                  <time className="tabular-nums">{item.date}</time>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer
        onSelectSection={handleSelectSection}
        onShareAction={handleCopyShare}
      />

      <ImageLightbox open={lightboxOpen} onClose={() => setLightboxOpen(false)} />

      {/* Back to top button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة إلى أعلى الصفحة"
          className="fixed bottom-6 left-6 z-30 flex h-10 w-10 items-center justify-center border border-zinc-950 bg-zinc-950 text-white shadow-md transition-colors hover:border-[#ff9f31] hover:bg-[#ff9f31] hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-[#ff9f31] dark:hover:text-zinc-950 cursor-pointer no-print"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Subtle Toast Feedback (mirrors daruae.news bookmark notification) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-enter fixed bottom-6 right-6 z-50 border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white shadow-lg dark:border-[#ff9f31] no-print"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
