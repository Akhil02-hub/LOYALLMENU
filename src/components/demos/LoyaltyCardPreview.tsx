'use client';

import * as React from 'react';
import Image from 'next/image';
import { Check, Coffee, Gift, Loader2, RotateCcw, ShieldCheck } from 'lucide-react';
import { DEMO_CAFE } from '@/config/demo-data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface HistoryEntry {
  id: string;
  label: string;
  note: string;
}

interface LoyaltyCardPreviewProps {
  initialStamps?: number;
  compact?: boolean;
  showHistory?: boolean;
  className?: string;
}

export function LoyaltyCardPreview({
  initialStamps = 4,
  compact = false,
  showHistory = false,
  className,
}: LoyaltyCardPreviewProps) {
  const required = DEMO_CAFE.requiredStamps;
  const [stamps, setStamps] = React.useState(initialStamps);
  const [isVerifying, setIsVerifying] = React.useState(false);
  const [redeemed, setRedeemed] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [history, setHistory] = React.useState<HistoryEntry[]>([
    { id: 'seed-1', label: 'Stamp #4 credited', note: 'Sample verified purchase · Demo' },
    { id: 'seed-2', label: 'Stamp #3 credited', note: 'Sample verified purchase · Demo' },
  ]);

  const rewardUnlocked = stamps >= required && !redeemed;
  const remaining = Math.max(0, required - stamps);

  const handleSimulatePurchase = () => {
    if (isVerifying || redeemed || stamps >= required) return;
    setIsVerifying(true);
    setStatusMessage('Checking purchase verification (demo)…');

    setTimeout(() => {
      const next = Math.min(required, stamps + 1);
      setStamps(next);
      setIsVerifying(false);
      setStatusMessage(
        next >= required
          ? 'Demo stamp #6 verified — reward unlocked.'
          : `Demo purchase verified — stamp #${next} credited automatically.`
      );
      setHistory((prev) => [
        {
          id: `demo-${Date.now()}`,
          label: `Stamp #${next} credited`,
          note: 'Simulated authorised purchase · Duplicate check OK',
        },
        ...prev.slice(0, 3),
      ]);
    }, 320);
  };

  const handleRedeem = () => {
    if (!rewardUnlocked || isVerifying) return;
    setIsVerifying(true);
    setStatusMessage('Marking reward redeemed (demo)…');
    setTimeout(() => {
      setRedeemed(true);
      setIsVerifying(false);
      setStatusMessage('Demo reward marked redeemed by restaurant.');
      setHistory((prev) => [
        {
          id: `redeem-${Date.now()}`,
          label: 'Reward redeemed',
          note: '1× Free Signature Filter Coffee · Demo',
        },
        ...prev.slice(0, 3),
      ]);
    }, 280);
  };

  const handleReset = () => {
    setStamps(0);
    setRedeemed(false);
    setIsVerifying(false);
    setStatusMessage('Demo card reset to 0 stamps.');
    setHistory([]);
  };

  if (compact) {
    return (
      <div className={cn('flex h-full flex-col bg-ivory p-3 text-charcoal', className)}>
        <div className="flex items-center justify-between gap-2 pb-2">
          <div>
            <p className="whitespace-nowrap text-[8.5px] font-semibold uppercase tracking-[0.11em] text-amberbrand-dark">
              Sample · Demo
            </p>
            <p className="font-display text-xs font-semibold text-forest">{DEMO_CAFE.name}</p>
          </div>
          <span className="border border-forest/20 bg-forest-soft px-1.5 py-0.5 text-[9px] font-semibold text-forest tabular-nums">
            {stamps}/{required}
          </span>
        </div>

        <div className="bg-forest p-3 text-ivory">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-amberbrand-light">
            {DEMO_CAFE.ruleLabel}
          </p>
          <p className="mt-0.5 truncate text-[10px] text-ivory/80">{DEMO_CAFE.eligibleItem}</p>
          <div className="mt-2.5 grid grid-cols-7 gap-1">
            {Array.from({ length: required }).map((_, idx) => {
              const filled = idx < stamps;
              return (
                <span
                  key={idx}
                  className={cn(
                    'flex aspect-square items-center justify-center rounded-full border text-[8px] font-bold',
                    filled
                      ? 'border-amberbrand bg-amberbrand text-charcoal'
                      : 'border-ivory/25 text-ivory/45'
                  )}
                >
                  {filled ? <Check className="h-2.5 w-2.5 stroke-[2.5]" aria-hidden="true" /> : idx + 1}
                </span>
              );
            })}
            <span
              className="flex aspect-square items-center justify-center rounded-full border border-amberbrand/60 bg-amberbrand/20 text-amberbrand-light"
              aria-label="Free reward position"
            >
              <Gift className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2.5 text-[9.5px] text-ivory/80">
            {remaining} more verified purchase{remaining === 1 ? '' : 's'} to unlock reward.
          </p>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-[9.5px] text-muted">
          <ShieldCheck className="h-3 w-3 shrink-0 text-forest" aria-hidden="true" />
          <span className="truncate">Verified purchase credit</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('w-full border border-line bg-white shadow-panel', className)}>
      {/* Dark forest loyalty card surface */}
      <div className="bg-forest p-5 text-ivory sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[3px] border border-ivory/20">
              <Image
                src={DEMO_CAFE.image}
                alt={DEMO_CAFE.imageAlt}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
                {DEMO_CAFE.badge}
              </p>
              <h3 className="font-display text-base font-semibold leading-tight text-ivory">
                {DEMO_CAFE.name}
              </h3>
            </div>
          </div>

          <span className="shrink-0 border border-ivory/20 bg-ivory/10 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-ivory">
            {redeemed ? 'Redeemed' : `${stamps} / ${required}`}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-ivory/15 pt-4">
          <p className="font-display text-lg font-semibold tracking-[-0.01em] text-ivory">
            {DEMO_CAFE.ruleLabel.toUpperCase()}
          </p>
          <p className="text-xs text-ivory/75">
            Eligible: {DEMO_CAFE.eligibleItem}
          </p>
        </div>

        {/* 7 Stamp Positions: 6 purchases + 1 free reward */}
        <div
          className="mt-5 grid grid-cols-7 gap-2"
          role="group"
          aria-label={`Loyalty stamp card: ${stamps} of ${required} purchase stamps completed`}
        >
          {Array.from({ length: required }).map((_, idx) => {
            const filled = idx < stamps && !redeemed;
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    'flex aspect-square w-full max-w-[46px] items-center justify-center rounded-full border transition-all duration-300',
                    filled
                      ? 'border-amberbrand bg-amberbrand text-charcoal scale-100'
                      : 'border-ivory/25 bg-ivory/[0.04] text-ivory/50'
                  )}
                >
                  {filled ? (
                    <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  ) : (
                    <Coffee className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  )}
                </div>
                <span className="text-[9px] tabular-nums text-ivory/60">
                  {idx + 1}
                </span>
              </div>
            );
          })}

          {/* 7th Free Reward Slot */}
          <div className="flex flex-col items-center gap-1">
            <div
              className={cn(
                'flex aspect-square w-full max-w-[46px] items-center justify-center rounded-full border transition-all duration-300',
                rewardUnlocked
                  ? 'border-ivory bg-ivory text-forest ring-2 ring-amberbrand ring-offset-2 ring-offset-forest'
                  : redeemed
                    ? 'border-ivory/25 bg-ivory/15 text-ivory/70'
                    : 'border-dashed border-amberbrand/65 bg-amberbrand/15 text-amberbrand-light'
              )}
            >
              <Gift className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="text-[9px] font-semibold uppercase tracking-[0.04em] text-amberbrand-light">
              Free
            </span>
          </div>
        </div>

        {/* Progress state */}
        <div
          className="mt-4 flex items-center justify-between gap-2 border-t border-ivory/15 pt-3 text-xs"
          aria-live="polite"
        >
          {redeemed ? (
            <span className="font-medium text-amberbrand-light">
              Reward redeemed in demo — ready for a fresh cycle.
            </span>
          ) : rewardUnlocked ? (
            <span className="font-semibold text-amberbrand-light">
              Reward unlocked! 1 Free {DEMO_CAFE.eligibleItem}.
            </span>
          ) : (
            <span className="text-ivory/85">
              Collect <strong className="text-ivory">{remaining}</strong> more verified stamp
              {remaining === 1 ? '' : 's'} to earn 1 free coffee.
            </span>
          )}
        </div>
      </div>

      {/* Interactive Demo Controls */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-2 sm:flex-row">
          {!rewardUnlocked && !redeemed && (
            <Button
              size="md"
              fullWidth
              onClick={handleSimulatePurchase}
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Verifying demo…
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Simulate authorised purchase (+1)
                </>
              )}
            </Button>
          )}

          {rewardUnlocked && (
            <Button
              size="md"
              variant="amber"
              fullWidth
              onClick={handleRedeem}
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Redeeming…
                </>
              ) : (
                <>
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  Simulate reward redemption
                </>
              )}
            </Button>
          )}

          {redeemed && (
            <Button size="md" fullWidth onClick={handleReset}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start a fresh demo card
            </Button>
          )}

          {!redeemed && (
            <Button
              size="md"
              variant="secondary"
              onClick={handleReset}
              disabled={isVerifying || stamps === 0}
              aria-label="Reset demo loyalty card"
              className="sm:w-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:sr-only">Reset</span>
            </Button>
          )}
        </div>

        {statusMessage && (
          <p className="mt-2.5 text-xs font-medium text-forest" role="status" aria-live="polite">
            {statusMessage}
          </p>
        )}

        <p className="mt-3 border-t border-line pt-2.5 text-[11px] leading-relaxed text-muted">
          <strong className="font-semibold text-charcoal">Demo notice:</strong> This is an
          interactive demonstration—not a real purchase or actual loyalty credit. In live use,
          stamps require verified purchase confirmation.
        </p>

        {showHistory && (
          <div className="mt-4 border-t border-line pt-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
              Sample Loyalty History
            </p>
            {history.length === 0 ? (
              <p className="mt-2 text-xs text-muted">
                No stamps yet. Trigger a simulated authorised purchase above to view entries.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-line text-xs">
                {history.map((entry) => (
                  <li key={entry.id} className="flex items-center justify-between gap-2 py-2">
                    <span className="font-medium text-charcoal">{entry.label}</span>
                    <span className="text-right text-[11px] text-muted">{entry.note}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
