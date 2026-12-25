interface BrandLogoProps {
  variant?: 'default' | 'light';
  compact?: boolean;
}

export function BrandLogo({ variant = 'default', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 30 : 38}
        height={compact ? 30 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          fill={isLight ? '#18181b' : '#0e0e0e'}
          className={isLight ? '' : 'dark:fill-zinc-100'}
        />
        <path
          d="M8 11H24C28.4183 11 32 14.5817 32 19V29H27V19C27 17.3431 25.6569 16 24 16H8V11Z"
          fill={isLight ? '#ffffff' : '#ffffff'}
          className={isLight ? '' : 'dark:fill-zinc-950'}
        />
        <path d="M8 22H21V29H8V22Z" fill="#ff9f31" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-xl' : 'text-[26px]'
          } ${
            isLight
              ? 'text-white'
              : 'text-zinc-950 dark:text-zinc-50'
          }`}
        >
          دار الإمارات
        </span>
        {!compact && (
          <span
            className={`text-[11px] font-medium mt-1 tracking-wide ${
              isLight
                ? 'text-zinc-400'
                : 'text-zinc-500 dark:text-zinc-400'
            }`}
          >
            صحيفة إماراتية إلكترونية مستقلة
          </span>
        )}
      </span>
    </span>
  );
}
