'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getComboSavings, type PackagePricing } from '@/config/pricing';
import { cn, formatInr } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { useEnquiry } from '@/components/forms/EnquiryContext';

interface PricingCardProps {
  pkg: PackagePricing;
}

export function PricingCard({ pkg }: PricingCardProps) {
  const { openEnquiry } = useEnquiry();
  const isFlagship = pkg.isFlagship;
  const savings = isFlagship ? getComboSavings() : null;

  return (
    <article
      className={cn(
        'flex h-full flex-col border transition-[border-color,transform] duration-200 ease-editorial',
        isFlagship
          ? 'border-forest bg-forest text-ivory lg:-translate-y-2 shadow-device-sm'
          : 'border-line bg-white text-charcoal hover:border-forest/45'
      )}
    >
      {/* Top accent strip */}
      <div
        className={cn(
          'flex items-center justify-between border-b px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em]',
          isFlagship
            ? 'border-ivory/15 bg-forest-deep text-amberbrand-light'
            : 'border-line bg-ivory-subtle text-muted'
        )}
      >
        <span>Package {pkg.code}</span>
        {pkg.badge && (
          <span className="bg-amberbrand px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] text-charcoal">
            {pkg.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3
          className={cn(
            'font-display text-xl font-semibold',
            isFlagship ? 'text-ivory' : 'text-charcoal'
          )}
        >
          {pkg.name}
        </h3>
        <p
          className={cn(
            'mt-2 text-sm leading-[1.6] xl:min-h-[68px]',
            isFlagship ? 'text-ivory/80' : 'text-muted'
          )}
        >
          {pkg.tagline}
        </p>

        {/* Transparent pricing separation */}
        <div
          className={cn(
            'mt-6 space-y-3 border-y py-5',
            isFlagship ? 'border-ivory/15' : 'border-line'
          )}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={cn(
                'text-xs font-medium uppercase tracking-[0.06em]',
                isFlagship ? 'text-ivory/75' : 'text-muted'
              )}
            >
              One-time setup
            </span>
            <span
              className={cn(
                'font-display text-2xl font-bold tabular-nums',
                isFlagship ? 'text-ivory' : 'text-charcoal'
              )}
            >
              {formatInr(pkg.setupFeeInr)}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <span
              className={cn(
                'text-xs font-medium uppercase tracking-[0.06em]',
                isFlagship ? 'text-ivory/75' : 'text-muted'
              )}
            >
              Recurring monthly
            </span>
            <span
              className={cn(
                'font-display text-2xl font-bold tabular-nums',
                isFlagship ? 'text-ivory' : 'text-charcoal'
              )}
            >
              {formatInr(pkg.monthlyFeeInr)}
              <span
                className={cn(
                  'text-xs font-normal',
                  isFlagship ? 'text-ivory/70' : 'text-muted'
                )}
              >
                /mo
              </span>
            </span>
          </div>

          {savings && (
            <p className="border-t border-ivory/15 pt-2.5 text-xs font-medium text-amberbrand-light">
              Save {formatInr(savings.setupSavingsInr)} on setup &amp;{' '}
              {formatInr(savings.monthlySavingsInr)}/month vs buying separately (
              {formatInr(savings.separateSetupInr)} + {formatInr(savings.separateMonthlyInr)}/mo).
            </p>
          )}
        </div>

        {/* Highlights */}
        <ul className="mt-6 flex-1 space-y-2.5">
          {pkg.highlights.map((item) => (
            <li
              key={item}
              className={cn(
                'flex items-start gap-2.5 text-[0.84rem] leading-snug',
                isFlagship ? 'text-ivory/90' : 'text-charcoal'
              )}
            >
              <Check
                className={cn(
                  'mt-0.5 h-4 w-4 shrink-0',
                  isFlagship ? 'text-amberbrand-light' : 'text-forest'
                )}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 space-y-2.5 pt-2">
          <Button
            variant={isFlagship ? 'amber' : 'primary'}
            size="lg"
            fullWidth
            onClick={() => openEnquiry(pkg.id)}
          >
            {pkg.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Link
            href={`/solutions/${pkg.id}`}
            className={cn(
              'block py-1.5 text-center text-xs font-medium underline-offset-4 hover:underline',
              isFlagship ? 'text-ivory/80 hover:text-ivory' : 'text-forest'
            )}
          >
            View full package details
          </Link>
        </div>

        <p
          className={cn(
            'mt-3 border-t pt-3 text-[11px] leading-relaxed xl:min-h-[88px]',
            isFlagship
              ? 'border-ivory/10 text-ivory/70'
              : 'border-line text-muted'
          )}
        >
          {pkg.clarificationNote}
        </p>
      </div>
    </article>
  );
}
