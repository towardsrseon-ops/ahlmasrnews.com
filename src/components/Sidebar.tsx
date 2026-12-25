import { Clock, Globe, MessageCircle, Share2, Rss } from 'lucide-react';
import {
  ARTICLE_IMAGE,
  TOC_ITEMS,
  TRENDING_NEWS,
} from '../data/article';

interface SidebarProps {
  activeSectionId: string;
  onSelectSection: (id: string) => void;
  onOpenLightbox: () => void;
  onShareAction: (label: string) => void;
}

export function Sidebar({
  activeSectionId,
  onSelectSection,
  onOpenLightbox,
  onShareAction,
}: SidebarProps) {
  const socialStats = [
    { name: 'فيسبوك', count: '2.1M', icon: Globe },
    { name: 'إنستغرام', count: '160K', icon: Share2 },
    { name: 'تيك توك', count: '681K', icon: Rss },
    { name: 'واتساب', count: 'تواصل', icon: MessageCircle },
  ];

  return (
    <aside className="space-y-8 lg:sticky lg:top-16 no-print">
      {/* Author Spotlight Card */}
      <div className="border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-[#141619]">
        <div className="heading-rule mb-4">
          <h3 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">
            عن الكاتب والمشروع
          </h3>
        </div>

        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onOpenLightbox}
            aria-label="تكبير صورة سجاد حسن شمير الغياض"
            className="h-16 w-16 shrink-0 overflow-hidden border border-zinc-200 bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 cursor-pointer"
          >
            <img
              src={ARTICLE_IMAGE}
              alt="سجاد حسن شمير الغياض"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[55%_36%]"
            />
          </button>

          <div className="min-w-0">
            <h4 className="text-base font-extrabold text-zinc-950 dark:text-zinc-50 leading-snug">
              سجاد حسن شمير الغياض
            </h4>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              كاتب وباحث في الفكر المعاصر
            </p>
          </div>
        </div>

        <dl className="mt-4 divide-y divide-zinc-200 border-t border-zinc-200 text-xs dark:divide-zinc-800 dark:border-zinc-800">
          <div className="flex items-center justify-between gap-2 py-2.5">
            <dt className="text-zinc-500 dark:text-zinc-400">المشروع الفكري</dt>
            <dd className="font-bold text-zinc-900 dark:text-zinc-100">
              الإنسان في زمن التحولات
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2.5">
            <dt className="text-zinc-500 dark:text-zinc-400">تاريخ الميلاد</dt>
            <dd className="font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
              24 سبتمبر 1997
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2.5">
            <dt className="text-zinc-500 dark:text-zinc-400">الهيكل المقترح</dt>
            <dd className="font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
              15 فصلًا
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => onSelectSection('author-card')}
          className="mt-4 w-full border border-zinc-950 bg-zinc-950 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[#ff9f31] hover:bg-[#ff9f31] hover:text-zinc-950 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:border-[#ff9f31] dark:hover:bg-[#ff9f31] cursor-pointer"
        >
          عرض البطاقة التعريفية الكاملة
        </button>
      </div>

      {/* Live ScrollSpy Table of Contents */}
      <div className="border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#141619]">
        <div className="heading-rule mb-3">
          <h3 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">
            فهرس المقال
          </h3>
        </div>
        <nav aria-label="فهرس المقال">
          <ul className="space-y-0.5">
            {TOC_ITEMS.map((item, idx) => {
              const active = activeSectionId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSection(item.id)}
                    className={`flex w-full items-baseline gap-2.5 px-2 py-1.5 text-right text-[13px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-zinc-100 font-bold text-[#c26a08] dark:bg-zinc-800/80 dark:text-[#ff9f31]'
                        : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800/40 dark:hover:text-zinc-100'
                    }`}
                  >
                    <span className="shrink-0 text-[11px] font-bold tabular-nums text-zinc-400 dark:text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Trending News Widget mirroring daruae.news .block-list-small-1 */}
      <div
        id="trending-section"
        className="border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#141619]"
      >
        <div className="heading-rule mb-4">
          <h3 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">
            أخبار تريند الآن
          </h3>
        </div>

        <ul className="divide-y divide-dotted divide-zinc-300 dark:divide-zinc-700">
          {TRENDING_NEWS.map((item, idx) => (
            <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#c26a08] dark:text-[#ff9f31]">
                <span>{item.category}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (idx === 0) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    onShareAction(`قراءة: ${item.title}`);
                  }
                }}
                className="mt-1 block text-right text-[13.5px] font-bold leading-snug text-zinc-900 transition-colors hover:text-[#d97706] dark:text-zinc-100 dark:hover:text-[#ff9f31] cursor-pointer"
              >
                {item.title}
              </button>
              <div className="mt-1.5 flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                <Clock className="h-3 w-3" />
                <time className="tabular-nums">{item.date}</time>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Social Counter Grid mirroring foxiz-social-follower */}
      <div className="border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#141619]">
        <div className="heading-rule mb-4">
          <h3 className="text-sm font-extrabold text-zinc-950 dark:text-zinc-50">
            تابعنا
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {socialStats.map(({ name, count, icon: Icon }) => (
            <button
              key={name}
              type="button"
              onClick={() => onShareAction(`متابعة ${name}`)}
              className="flex flex-col items-center justify-center border border-zinc-200 bg-zinc-50 px-3 py-3 text-center transition-colors hover:border-[#ff9f31] hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-[#ff9f31] cursor-pointer"
            >
              <Icon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
              <span className="mt-1.5 text-sm font-extrabold tabular-nums text-zinc-950 dark:text-zinc-50">
                {count}
              </span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
