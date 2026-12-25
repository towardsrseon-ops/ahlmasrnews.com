import { BrandLogo } from './BrandLogo';
import { Globe, MessageCircle, Share2, Rss } from 'lucide-react';

interface FooterProps {
  onSelectSection: (id: string) => void;
  onShareAction: (label: string) => void;
}

export function Footer({ onSelectSection, onShareAction }: FooterProps) {
  const quickLinks = [
    { label: 'بداية المقال', id: 'top' },
    { label: 'المشروع الفكري', id: 'book-project' },
    { label: 'فصول الكتاب', id: 'book-chapters' },
    { label: 'البطاقة التعريفية', id: 'author-card' },
    { label: 'رسالة المقال', id: 'closing-message' },
  ];

  return (
    <footer
      id="site-footer"
      className="bg-black text-zinc-300 no-print"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              منصة إخبارية وثقافية عربية تهتم بتغطية القضايا الفكرية والمجتمعية
              والتقنية والفنية، وتفتح مساحات حوار للأقلام والمشاريع الشبابية
              المعاصرة.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h4 className="mb-4 border-b border-zinc-800 pb-2 text-sm font-bold text-white">
              أقسام سريعة
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (link.id === 'top') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        onSelectSection(link.id);
                      }
                    }}
                    className="text-zinc-400 transition-colors hover:text-[#ff9f31] cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <h4 className="mb-4 border-b border-zinc-800 pb-2 text-sm font-bold text-white">
              تجدنا على مواقع التواصل
            </h4>
            <div className="flex items-center gap-2.5">
              {[
                { label: 'الموقع الرسمي', icon: Globe },
                { label: 'واتساب', icon: MessageCircle },
                { label: 'مشاركة المقال', icon: Share2 },
                { label: 'خلاصة RSS', icon: Rss },
              ].map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onShareAction(label)}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-zinc-800 bg-zinc-950 text-zinc-300 transition-colors hover:border-[#ff9f31] hover:text-[#ff9f31] cursor-pointer"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© 2026 صحيفة دار الإمارات. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onShareAction('سياسة الخصوصية')}
              className="transition-colors hover:text-zinc-300 cursor-pointer"
            >
              سياسة الخصوصية
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onShareAction('شروط الاستخدام')}
              className="transition-colors hover:text-zinc-300 cursor-pointer"
            >
              شروط الاستخدام
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
