import { BRAND } from '@/config/brand';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Pure typographic brand mark for loyallmenu.
 * Uses geometric tracking and a precision amber separator dot without an unnecessary icon.
 */
export function BrandLogo({ tone = 'dark', size = 'md', className }: BrandLogoProps) {
  const sizeClass =
    size === 'sm'
      ? 'text-[0.95rem] tracking-[0.14em]'
      : size === 'lg'
        ? 'text-[1.35rem] tracking-[0.14em]'
        : 'text-[1.06rem] tracking-[0.14em]';

  const leftColor = tone === 'light' ? 'text-ivory' : 'text-forest';
  const rightColor = tone === 'light' ? 'text-ivory/80' : 'text-charcoal/85';

  return (
    <span
      className={cn(
        'inline-flex items-baseline font-display uppercase select-none leading-none',
        sizeClass,
        className
      )}
      aria-label={BRAND.name}
    >
      <span className={cn('font-bold', leftColor)}>{BRAND.wordmarkLeft}</span>
      <span
        className="mx-[0.09em] inline-block h-[0.26em] w-[0.26em] rounded-full bg-amberbrand align-baseline"
        aria-hidden="true"
      />
      <span className={cn('font-medium', rightColor)}>{BRAND.wordmarkRight}</span>
    </span>
  );
}
