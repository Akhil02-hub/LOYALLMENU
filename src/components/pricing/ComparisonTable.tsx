'use client';

import * as React from 'react';
import { Check, Minus, PlusCircle } from 'lucide-react';
import { COMPARISON_ROWS, type ComparisonStatus } from '@/config/comparison';
import { PACKAGES, type PackageId } from '@/config/pricing';
import { cn, formatInr } from '@/lib/utils';
import { useEnquiry } from '@/components/forms/EnquiryContext';

function StatusBadge({ status, darkCol = false }: { status: ComparisonStatus; darkCol?: boolean }) {
  if (status === 'Included') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 text-xs font-semibold',
          darkCol ? 'text-forest' : 'text-forest'
        )}
      >
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-forest text-ivory">
          <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
        </span>
        Included
      </span>
    );
  }

  if (status === 'Available separately') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amberbrand-dark">
        <PlusCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Available separately
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <Minus className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
      Not included
    </span>
  );
}

export function ComparisonTable() {
  const [selectedMobilePkg, setSelectedMobilePkg] = React.useState<PackageId>('menu-loyalty-combo');
  const { openEnquiry } = useEnquiry();

  const activeMobilePackage =
    PACKAGES.find((p) => p.id === selectedMobilePkg) ?? PACKAGES[2];

  return (
    <div>
      {/* Desktop comparison table (lg+) */}
      <div className="hidden overflow-hidden border border-line bg-white lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Feature comparison across loyallmenu Digital Menu, Digital Loyalty Card, Menu + Loyalty Combo, and Full Business Website packages
          </caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-[30%] bg-ivory-subtle px-5 py-5 align-bottom">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Feature
                </p>
              </th>
              {PACKAGES.map((pkg) => (
                <th
                  key={pkg.id}
                  scope="col"
                  className={cn(
                    'w-[17.5%] border-l border-line px-4 py-5 align-bottom',
                    pkg.isFlagship ? 'bg-forest text-ivory' : 'bg-ivory-subtle text-charcoal'
                  )}
                >
                  {pkg.badge && (
                    <span className="mb-2 inline-block bg-amberbrand px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-charcoal">
                      {pkg.badge}
                    </span>
                  )}
                  <p className="font-display text-sm font-semibold">{pkg.shortName}</p>
                  <p
                    className={cn(
                      'mt-1 text-xs tabular-nums',
                      pkg.isFlagship ? 'text-ivory/80' : 'text-muted'
                    )}
                  >
                    {formatInr(pkg.setupFeeInr)} setup · {formatInr(pkg.monthlyFeeInr)}/mo
                  </p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.feature} className="transition-colors hover:bg-ivory/50">
                <th scope="row" className="px-5 py-4 font-normal">
                  <p className="text-sm font-medium text-charcoal">{row.feature}</p>
                  {row.note && (
                    <p className="mt-0.5 text-xs text-muted">{row.note}</p>
                  )}
                </th>
                {PACKAGES.map((pkg) => (
                  <td
                    key={pkg.id}
                    className={cn(
                      'border-l border-line px-4 py-4 align-middle',
                      pkg.isFlagship && 'bg-forest-tint/70'
                    )}
                  >
                    <StatusBadge status={row.values[pkg.id]} darkCol={pkg.isFlagship} />
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-line-strong bg-ivory">
              <th scope="row" className="px-5 py-4 text-xs font-medium text-muted">
                All prices in INR. Setup fees are one-time; subscriptions recur monthly.
              </th>
              {PACKAGES.map((pkg) => (
                <td
                  key={pkg.id}
                  className={cn(
                    'border-l border-line px-4 py-4',
                    pkg.isFlagship && 'bg-forest-soft'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => openEnquiry(pkg.id)}
                    className={cn(
                      'w-full rounded-[3px] px-3 py-2 text-xs font-semibold transition-colors',
                      pkg.isFlagship
                        ? 'bg-forest text-ivory hover:bg-forest-hover'
                        : 'border border-forest/35 bg-white text-forest hover:bg-forest hover:text-ivory'
                    )}
                  >
                    {pkg.ctaLabel}
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet (< lg): Clean package-selector layout, zero horizontal overflow */}
      <div className="space-y-4 lg:hidden">
        <div
          className="grid grid-cols-2 gap-1.5 border border-line bg-ivory-subtle p-1.5"
          role="tablist"
          aria-label="Choose a package to inspect included features"
        >
          {PACKAGES.map((pkg) => {
            const active = pkg.id === selectedMobilePkg;
            return (
              <button
                key={pkg.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedMobilePkg(pkg.id)}
                className={cn(
                  'min-h-[48px] rounded-[2px] px-3 py-2 text-left transition-colors',
                  active
                    ? 'bg-forest text-ivory'
                    : 'bg-white text-charcoal hover:bg-ivory'
                )}
              >
                <span className="block text-xs font-semibold leading-tight">
                  {pkg.shortName}
                </span>
                <span
                  className={cn(
                    'mt-0.5 block text-[10.5px] tabular-nums',
                    active ? 'text-amberbrand-light' : 'text-muted'
                  )}
                >
                  {formatInr(pkg.setupFeeInr)} + {formatInr(pkg.monthlyFeeInr)}/mo
                </span>
              </button>
            );
          })}
        </div>

        <div className="border border-line bg-white" role="tabpanel">
          <div className="flex items-center justify-between gap-2 border-b border-line bg-ivory px-4 py-3.5">
            <div>
              <p className="font-display text-sm font-semibold text-charcoal">
                {activeMobilePackage.name}
              </p>
              <p className="text-xs tabular-nums text-muted">
                {formatInr(activeMobilePackage.setupFeeInr)} one-time +{' '}
                {formatInr(activeMobilePackage.monthlyFeeInr)}/month
              </p>
            </div>
            {activeMobilePackage.badge && (
              <span className="bg-amberbrand px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-charcoal">
                {activeMobilePackage.badge}
              </span>
            )}
          </div>

          <ul className="divide-y divide-line">
            {COMPARISON_ROWS.map((row) => (
              <li
                key={row.feature}
                className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-charcoal">{row.feature}</p>
                  {row.note && <p className="text-xs text-muted">{row.note}</p>}
                </div>
                <div className="shrink-0">
                  <StatusBadge status={row.values[selectedMobilePkg]} />
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-line bg-ivory p-4">
            <button
              type="button"
              onClick={() => openEnquiry(activeMobilePackage.id)}
              className="h-11 w-full rounded-[3px] bg-forest text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
            >
              {activeMobilePackage.ctaLabel}
            </button>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        Note: The Full Business Website package includes a curated menu presentation section on your
        site, and does not automatically include the standalone Digital QR Menu dashboard or Digital
        Loyalty Card system. Those remain available separately.
      </p>
    </div>
  );
}
